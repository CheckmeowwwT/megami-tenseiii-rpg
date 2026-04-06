package game

import (
	"fmt"
	"math/rand"
	"strings"
	"server/models"
)

type GamePhase int

const (
	PhaseExplore GamePhase = iota
	PhaseCombat
	PhaseDialogue
	PhaseGameOver
	PhaseVictory
)

type CombatState struct {
	Enemies []*models.Enemy `json:"enemies"`
	Turn    int             `json:"turn"`
}

type GameMessage struct {
	Text   string `json:"text"`
	Type   string `json:"type"` // "narration", "combat", "loot", "system", "error"
}

type GameState struct {
	Player    *models.Player         `json:"player"`
	Phase     GamePhase              `json:"phase"`
	Combat    *CombatState           `json:"combat,omitempty"`
	Rooms     map[string]*models.Room `json:"rooms"`
	Items     map[string]*models.Item `json:"items"`
	EnemyDB   map[string]*models.EnemyTemplate `json:"-"`
	Messages  []GameMessage          `json:"messages"`
}

func NewGame(playerName string, class models.PlayerClass) *GameState {
	gs := &GameState{
		Player:   models.NewPlayer(playerName, class),
		Phase:    PhaseExplore,
		Rooms:    buildWorld(),
		Items:    buildItems(),
		EnemyDB:  buildEnemies(),
		Messages: make([]GameMessage, 0),
	}
	gs.Player.RoomID = "entrance"
	gs.Player.Explored["entrance"] = true
	gs.addMsg("narration", gs.Rooms["entrance"].Description)
	gs.addMsg("system", fmt.Sprintf("Welcome, %s the %s. Type 'help' for commands.", playerName, className(class)))
	return gs
}

func (gs *GameState) addMsg(t string, text string) {
	gs.Messages = append(gs.Messages, GameMessage{Text: text, Type: t})
}

func (gs *GameState) ClearMessages() {
	gs.Messages = gs.Messages[:0]
}

func (gs *GameState) ProcessCommand(input string) {
	gs.ClearMessages()
	parts := strings.Fields(strings.ToLower(strings.TrimSpace(input)))
	if len(parts) == 0 {
		return
	}

	cmd := parts[0]
	args := parts[1:]

	switch gs.Phase {
	case PhaseExplore:
		gs.handleExplore(cmd, args)
	case PhaseCombat:
		gs.handleCombat(cmd, args)
	case PhaseGameOver:
		gs.addMsg("system", "You are dead. Start a new game.")
	case PhaseVictory:
		gs.addMsg("system", "You have conquered the dungeon! Start a new game to play again.")
	}
}

// ── EXPLORATION ──

func (gs *GameState) handleExplore(cmd string, args []string) {
	switch cmd {
	case "go", "move", "n", "s", "e", "w", "north", "south", "east", "west":
		dir := cmd
		if (cmd == "go" || cmd == "move") && len(args) > 0 {
			dir = args[0]
		}
		dir = normalizeDirection(dir)
		gs.movePlayer(dir)

	case "look", "l":
		gs.lookAround()

	case "take", "pickup", "grab":
		if len(args) > 0 {
			gs.takeItem(strings.Join(args, " "))
		} else {
			gs.addMsg("error", "Take what?")
		}

	case "inventory", "inv", "i":
		gs.showInventory()

	case "equip":
		if len(args) > 0 {
			gs.equipItem(strings.Join(args, " "))
		} else {
			gs.addMsg("error", "Equip what?")
		}

	case "use":
		if len(args) > 0 {
			gs.useItem(strings.Join(args, " "))
		} else {
			gs.addMsg("error", "Use what?")
		}

	case "stats", "status":
		gs.showStats()

	case "map":
		gs.showMap()

	case "help", "h":
		gs.showHelp()

	default:
		gs.addMsg("error", "Unknown command. Type 'help' for available commands.")
	}
}

func (gs *GameState) movePlayer(dir string) {
	room := gs.Rooms[gs.Player.RoomID]
	exit := room.GetExit(dir)

	if exit == nil {
		gs.addMsg("error", "You can't go that way.")
		return
	}
	if exit.Locked {
		if gs.Player.Inventory.HasItem(exit.KeyID) {
			gs.Player.Inventory.RemoveItem(exit.KeyID, 1)
			exit.Locked = false
			gs.addMsg("system", "You use the key. The path unlocks.")
		} else {
			gs.addMsg("error", "This way is locked. You need a key.")
			return
		}
	}

	newRoom := gs.Rooms[exit.RoomID]
	gs.Player.RoomID = exit.RoomID
	gs.Player.Explored[exit.RoomID] = true
	gs.addMsg("narration", fmt.Sprintf("You move %s to %s.", dir, newRoom.Name))
	gs.addMsg("narration", newRoom.Description)

	// trigger encounters
	if len(newRoom.EnemyIDs) > 0 && !newRoom.Visited {
		gs.startCombat(newRoom)
	}
	newRoom.Visited = true

	// ground items
	if len(newRoom.ItemIDs) > 0 {
		names := make([]string, 0)
		for _, id := range newRoom.ItemIDs {
			if item, ok := gs.Items[id]; ok {
				names = append(names, item.Name)
			}
		}
		if len(names) > 0 {
			gs.addMsg("loot", "You notice on the ground: "+strings.Join(names, ", "))
		}
	}
}

func (gs *GameState) lookAround() {
	room := gs.Rooms[gs.Player.RoomID]
	gs.addMsg("narration", room.Name)
	gs.addMsg("narration", room.Description)

	exits := make([]string, 0)
	for _, exit := range room.Exits {
		status := exit.Direction
		if exit.Locked {
			status += " (locked)"
		}
		exits = append(exits, status)
	}
	gs.addMsg("system", "Exits: "+strings.Join(exits, ", "))

	if len(room.ItemIDs) > 0 {
		names := make([]string, 0)
		for _, id := range room.ItemIDs {
			if item, ok := gs.Items[id]; ok {
				names = append(names, item.Name)
			}
		}
		gs.addMsg("loot", "On the ground: "+strings.Join(names, ", "))
	}
}

func (gs *GameState) takeItem(name string) {
	room := gs.Rooms[gs.Player.RoomID]
	name = strings.ToLower(name)
	for _, id := range room.ItemIDs {
		item, ok := gs.Items[id]
		if !ok {
			continue
		}
		if strings.ToLower(item.Name) == name || strings.Contains(strings.ToLower(item.Name), name) {
			if gs.Player.Inventory.AddItem(item, 1) {
				room.RemoveItem(id)
				gs.addMsg("loot", fmt.Sprintf("You pick up %s.", item.Name))
			} else {
				gs.addMsg("error", "Inventory full.")
			}
			return
		}
	}
	gs.addMsg("error", "You don't see that here.")
}

func (gs *GameState) equipItem(name string) {
	name = strings.ToLower(name)
	for _, slot := range gs.Player.Inventory.Slots {
		if strings.Contains(strings.ToLower(slot.Item.Name), name) {
			if slot.Item.Type != models.Weapon && slot.Item.Type != models.Armor {
				gs.addMsg("error", "You can't equip that.")
				return
			}
			old := gs.Player.Equip(slot.Item)
			gs.Player.Inventory.RemoveItem(slot.Item.ID, 1)
			if old != nil {
				gs.Player.Inventory.AddItem(old, 1)
				gs.addMsg("system", fmt.Sprintf("Equipped %s. Unequipped %s.", slot.Item.Name, old.Name))
			} else {
				gs.addMsg("system", fmt.Sprintf("Equipped %s.", slot.Item.Name))
			}
			return
		}
	}
	gs.addMsg("error", "You don't have that.")
}

func (gs *GameState) useItem(name string) {
	name = strings.ToLower(name)
	for _, slot := range gs.Player.Inventory.Slots {
		if strings.Contains(strings.ToLower(slot.Item.Name), name) {
			if slot.Item.Type != models.Consumable {
				gs.addMsg("error", "You can't use that.")
				return
			}
			if slot.Item.HealAmount > 0 {
				gs.Player.Heal(slot.Item.HealAmount)
				gs.addMsg("system", fmt.Sprintf("Used %s. Healed %d HP. (%d/%d)", slot.Item.Name, slot.Item.HealAmount, gs.Player.HP, gs.Player.MaxHP))
			}
			if slot.Item.Effect == models.Regen {
				gs.Player.Effects = append(gs.Player.Effects, models.ActiveEffect{
					Effect: models.Regen, Remaining: slot.Item.EffectDur, Potency: slot.Item.HealAmount / slot.Item.EffectDur,
				})
			}
			gs.Player.Inventory.RemoveItem(slot.Item.ID, 1)
			return
		}
	}
	gs.addMsg("error", "You don't have that.")
}

func (gs *GameState) showInventory() {
	if len(gs.Player.Inventory.Slots) == 0 {
		gs.addMsg("system", "Inventory is empty.")
		return
	}
	gs.addMsg("system", fmt.Sprintf("Gold: %d", gs.Player.Inventory.Gold))
	for _, slot := range gs.Player.Inventory.Slots {
		line := slot.Item.Name
		if slot.Quantity > 1 {
			line += fmt.Sprintf(" x%d", slot.Quantity)
		}
		gs.addMsg("system", "  "+line)
	}
}

func (gs *GameState) showStats() {
	p := gs.Player
	gs.addMsg("system", fmt.Sprintf("%s - Level %d %s", p.Name, p.Level, className(p.Class)))
	gs.addMsg("system", fmt.Sprintf("HP: %d/%d  Mana: %d/%d", p.HP, p.MaxHP, p.Mana, p.MaxMana))
	gs.addMsg("system", fmt.Sprintf("ATK: %d  DEF: %d  SPD: %d", p.TotalAttack(), p.TotalDefense(), p.Speed))
	gs.addMsg("system", fmt.Sprintf("XP: %d/%d  Crit: %.0f%%  Dodge: %.0f%%", p.XP, p.XPToLevel, p.CritRate*100, p.DodgeRate*100))
	if p.Weapon != nil {
		gs.addMsg("system", "Weapon: "+p.Weapon.Name)
	}
	if p.ArmorSlot != nil {
		gs.addMsg("system", "Armor: "+p.ArmorSlot.Name)
	}
}

func (gs *GameState) showMap() {
	gs.addMsg("system", "Explored rooms:")
	for id := range gs.Player.Explored {
		room := gs.Rooms[id]
		marker := "  "
		if id == gs.Player.RoomID {
			marker = "> "
		}
		gs.addMsg("system", marker+room.Name)
	}
}

func (gs *GameState) showHelp() {
	gs.addMsg("system", "Commands: go/move [direction], look, take [item], inventory, equip [item], use [item], stats, map, help")
	gs.addMsg("system", "In combat: attack, skill [name], item [name], flee")
	gs.addMsg("system", "Directions: north/n, south/s, east/e, west/w")
}

// ── COMBAT ──

func (gs *GameState) startCombat(room *models.Room) {
	enemies := make([]*models.Enemy, 0)
	for _, eid := range room.EnemyIDs {
		if tmpl, ok := gs.EnemyDB[eid]; ok {
			enemies = append(enemies, models.NewEnemy(tmpl, gs.Player.Level))
		}
	}
	if len(enemies) == 0 {
		return
	}
	gs.Phase = PhaseCombat
	gs.Combat = &CombatState{Enemies: enemies, Turn: 1}

	names := make([]string, 0)
	for _, e := range enemies {
		names = append(names, fmt.Sprintf("%s (HP:%d)", e.Template.Name, e.CurrentHP))
	}
	gs.addMsg("combat", "Enemies appear: "+strings.Join(names, ", "))
}

func (gs *GameState) handleCombat(cmd string, args []string) {
	switch cmd {
	case "attack", "a":
		gs.combatAttack()
	case "skill", "s":
		if len(args) > 0 {
			gs.combatSkill(strings.Join(args, "_"))
		} else {
			gs.addMsg("error", "Which skill? Available:")
			for _, sk := range gs.Player.Skills {
				cd := ""
				if sk.CoolLeft > 0 {
					cd = fmt.Sprintf(" (CD: %d)", sk.CoolLeft)
				}
				gs.addMsg("system", fmt.Sprintf("  %s - %d mana%s", sk.Name, sk.ManaCost, cd))
			}
		}
	case "item":
		if len(args) > 0 {
			gs.useItem(strings.Join(args, " "))
			gs.enemyTurn()
		} else {
			gs.addMsg("error", "Use which item?")
		}
	case "flee", "run":
		gs.combatFlee()
	default:
		gs.addMsg("error", "Combat commands: attack, skill [name], item [name], flee")
	}
}

func (gs *GameState) combatAttack() {
	target := gs.firstAliveEnemy()
	if target == nil {
		return
	}

	dmg := gs.Player.TotalAttack()
	crit := gs.Player.RollCrit()
	if crit {
		dmg = int(float64(dmg) * 1.8)
	}

	actual := target.TakeDamage(dmg)
	msg := fmt.Sprintf("You hit %s for %d damage.", target.Template.Name, actual)
	if crit {
		msg = "CRITICAL! " + msg
	}
	gs.addMsg("combat", msg)

	if !target.IsAlive() {
		gs.enemyDefeated(target)
	}

	if gs.allEnemiesDead() {
		gs.combatVictory()
		return
	}
	gs.enemyTurn()
}

func (gs *GameState) combatSkill(skillID string) {
	skill := gs.Player.GetSkill(skillID)
	if skill == nil {
		// try matching by name
		for i := range gs.Player.Skills {
			if strings.Contains(strings.ToLower(gs.Player.Skills[i].Name), strings.ReplaceAll(skillID, "_", " ")) {
				skill = &gs.Player.Skills[i]
				break
			}
		}
	}
	if skill == nil {
		gs.addMsg("error", "Unknown skill.")
		return
	}
	if skill.CoolLeft > 0 {
		gs.addMsg("error", fmt.Sprintf("%s is on cooldown (%d turns).", skill.Name, skill.CoolLeft))
		return
	}
	if gs.Player.Mana < skill.ManaCost {
		gs.addMsg("error", "Not enough mana.")
		return
	}

	gs.Player.Mana -= skill.ManaCost
	skill.CoolLeft = skill.Cooldown

	if skill.AoE {
		for _, e := range gs.Combat.Enemies {
			if !e.IsAlive() {
				continue
			}
			actual := e.TakeDamage(skill.Damage)
			gs.addMsg("combat", fmt.Sprintf("%s hits %s for %d!", skill.Name, e.Template.Name, actual))
			if skill.Effect != "" {
				e.Effects = append(e.Effects, models.ActiveEffect{Effect: skill.Effect, Remaining: skill.EffDur, Potency: skill.Damage / 3})
			}
			if !e.IsAlive() {
				gs.enemyDefeated(e)
			}
		}
	} else {
		target := gs.firstAliveEnemy()
		if target == nil {
			return
		}
		actual := target.TakeDamage(skill.Damage)
		gs.addMsg("combat", fmt.Sprintf("%s hits %s for %d!", skill.Name, target.Template.Name, actual))
		if skill.Effect != "" {
			target.Effects = append(target.Effects, models.ActiveEffect{Effect: skill.Effect, Remaining: skill.EffDur, Potency: skill.Damage / 3})
			gs.addMsg("combat", fmt.Sprintf("%s is affected by %s!", target.Template.Name, skill.Effect))
		}
		if !target.IsAlive() {
			gs.enemyDefeated(target)
		}
	}

	if gs.allEnemiesDead() {
		gs.combatVictory()
		return
	}
	gs.enemyTurn()
}

func (gs *GameState) combatFlee() {
	chance := 0.4 + float64(gs.Player.Speed)*0.03
	if rand.Float64() < chance {
		gs.addMsg("combat", "You flee successfully!")
		gs.Phase = PhaseExplore
		gs.Combat = nil
	} else {
		gs.addMsg("combat", "Failed to flee!")
		gs.enemyTurn()
	}
}

func (gs *GameState) enemyTurn() {
	for _, e := range gs.Combat.Enemies {
		if !e.IsAlive() {
			continue
		}

		logs := e.TickEffects()
		for _, l := range logs {
			gs.addMsg("combat", l)
		}
		if !e.IsAlive() {
			gs.enemyDefeated(e)
			continue
		}

		if e.HasEffect(models.Stun) {
			gs.addMsg("combat", e.Template.Name+" is stunned!")
			continue
		}

		if gs.Player.RollDodge() {
			gs.addMsg("combat", fmt.Sprintf("%s attacks but you dodge!", e.Template.Name))
			continue
		}

		dmg := e.Attack
		actual := gs.Player.TakeDamage(dmg)
		gs.addMsg("combat", fmt.Sprintf("%s hits you for %d damage. (HP: %d/%d)", e.Template.Name, actual, gs.Player.HP, gs.Player.MaxHP))
	}

	// player effects tick
	plogs := gs.Player.TickEffects()
	for _, l := range plogs {
		gs.addMsg("combat", l)
	}
	gs.Player.TickCooldowns()
	gs.Combat.Turn++

	if !gs.Player.IsAlive() {
		gs.Phase = PhaseGameOver
		gs.addMsg("system", "You have been slain...")
	}

	if gs.allEnemiesDead() {
		gs.combatVictory()
	}
}

func (gs *GameState) enemyDefeated(e *models.Enemy) {
	gs.addMsg("combat", fmt.Sprintf("%s is defeated!", e.Template.Name))
	leveled := gs.Player.GainXP(e.Template.XPReward)
	gs.Player.Inventory.Gold += e.Template.GoldReward
	gs.addMsg("loot", fmt.Sprintf("+%d XP, +%d gold", e.Template.XPReward, e.Template.GoldReward))
	if leveled {
		gs.addMsg("system", fmt.Sprintf("LEVEL UP! You are now level %d!", gs.Player.Level))
	}

	// loot drops
	for _, loot := range e.Template.LootTable {
		if rand.Float64() < loot.DropChance {
			if item, ok := gs.Items[loot.ItemID]; ok {
				gs.Player.Inventory.AddItem(item, 1)
				gs.addMsg("loot", fmt.Sprintf("Dropped: %s", item.Name))
			}
		}
	}
}

func (gs *GameState) combatVictory() {
	gs.Phase = PhaseExplore
	gs.Combat = nil
	gs.addMsg("combat", "All enemies defeated!")
}

func (gs *GameState) firstAliveEnemy() *models.Enemy {
	for _, e := range gs.Combat.Enemies {
		if e.IsAlive() {
			return e
		}
	}
	return nil
}

func (gs *GameState) allEnemiesDead() bool {
	if gs.Combat == nil {
		return true
	}
	for _, e := range gs.Combat.Enemies {
		if e.IsAlive() {
			return false
		}
	}
	return true
}

// ── HELPERS ──

func normalizeDirection(d string) string {
	switch d {
	case "n", "north":
		return "north"
	case "s", "south":
		return "south"
	case "e", "east":
		return "east"
	case "w", "west":
		return "west"
	}
	return d
}

func className(c models.PlayerClass) string {
	switch c {
	case models.Warrior:
		return "Warrior"
	case models.Mage:
		return "Mage"
	case models.Rogue:
		return "Rogue"
	}
	return "Unknown"
}