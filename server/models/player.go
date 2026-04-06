package models

import "math/rand"

type PlayerClass int

const (
	Warrior PlayerClass = iota
	Mage
	Rogue
)

type Skill struct {
	ID       string       `json:"id"`
	Name     string       `json:"name"`
	ManaCost int          `json:"mana_cost"`
	Damage   int          `json:"damage"`
	Effect   StatusEffect `json:"effect,omitempty"`
	EffDur   int          `json:"effect_duration,omitempty"`
	AoE      bool         `json:"aoe"`
	Cooldown int          `json:"cooldown"`
	CoolLeft int          `json:"cooldown_left"`
}

type Player struct {
	Name      string         `json:"name"`
	Class     PlayerClass    `json:"class"`
	Level     int            `json:"level"`
	XP        int            `json:"xp"`
	XPToLevel int            `json:"xp_to_level"`
	HP        int            `json:"hp"`
	MaxHP     int            `json:"max_hp"`
	Mana      int            `json:"mana"`
	MaxMana   int            `json:"max_mana"`
	Attack    int            `json:"attack"`
	Defense   int            `json:"defense"`
	Speed     int            `json:"speed"`
	CritRate  float64        `json:"crit_rate"`
	DodgeRate float64        `json:"dodge_rate"`
	Inventory *Inventory     `json:"inventory"`
	Weapon    *Item          `json:"weapon,omitempty"`
	ArmorSlot *Item          `json:"armor,omitempty"`
	Skills    []Skill        `json:"skills"`
	Effects   []ActiveEffect `json:"effects"`
	RoomID    string         `json:"room_id"`
	Explored  map[string]bool`json:"explored"`
}

func NewPlayer(name string, class PlayerClass) *Player {
	p := &Player{
		Name:      name,
		Class:     class,
		Level:     1,
		XP:        0,
		XPToLevel: 100,
		Inventory: NewInventory(20),
		Effects:   make([]ActiveEffect, 0),
		Skills:    make([]Skill, 0),
		Explored:  make(map[string]bool),
	}

	switch class {
	case Warrior:
		p.MaxHP = 120
		p.MaxMana = 30
		p.Attack = 14
		p.Defense = 10
		p.Speed = 8
		p.CritRate = 0.05
		p.DodgeRate = 0.05
		p.Skills = []Skill{
			{ID: "shield_bash", Name: "Shield Bash", ManaCost: 10, Damage: 18, Effect: Stun, EffDur: 1, Cooldown: 3},
			{ID: "counter", Name: "Counter Stance", ManaCost: 15, Damage: 0, Cooldown: 4},
		}
	case Mage:
		p.MaxHP = 70
		p.MaxMana = 100
		p.Attack = 8
		p.Defense = 5
		p.Speed = 10
		p.CritRate = 0.10
		p.DodgeRate = 0.08
		p.Skills = []Skill{
			{ID: "fireball", Name: "Fireball", ManaCost: 20, Damage: 30, Effect: Burn, EffDur: 2, AoE: true, Cooldown: 2},
			{ID: "ice_shard", Name: "Ice Shard", ManaCost: 12, Damage: 18, Effect: Stun, EffDur: 1, Cooldown: 3},
		}
	case Rogue:
		p.MaxHP = 85
		p.MaxMana = 50
		p.Attack = 12
		p.Defense = 6
		p.Speed = 14
		p.CritRate = 0.25
		p.DodgeRate = 0.20
		p.Skills = []Skill{
			{ID: "backstab", Name: "Backstab", ManaCost: 15, Damage: 35, Cooldown: 3},
			{ID: "poison_blade", Name: "Poison Blade", ManaCost: 10, Damage: 12, Effect: Poison, EffDur: 3, Cooldown: 2},
		}
	}

	p.HP = p.MaxHP
	p.Mana = p.MaxMana
	return p
}

func (p *Player) GainXP(amount int) bool {
	p.XP += amount
	if p.XP >= p.XPToLevel {
		p.LevelUp()
		return true
	}
	return false
}

func (p *Player) LevelUp() {
	p.Level++
	p.XP -= p.XPToLevel
	p.XPToLevel = int(float64(p.XPToLevel) * 1.4)

	switch p.Class {
	case Warrior:
		p.MaxHP += 15
		p.Attack += 3
		p.Defense += 3
		p.MaxMana += 5
	case Mage:
		p.MaxHP += 8
		p.Attack += 2
		p.Defense += 1
		p.MaxMana += 15
	case Rogue:
		p.MaxHP += 10
		p.Attack += 3
		p.Defense += 2
		p.MaxMana += 8
		p.CritRate += 0.02
	}

	p.HP = p.MaxHP
	p.Mana = p.MaxMana
}

func (p *Player) TotalAttack() int {
	total := p.Attack
	if p.Weapon != nil {
		total += p.Weapon.Attack
	}
	return total
}

func (p *Player) TotalDefense() int {
	total := p.Defense
	if p.ArmorSlot != nil {
		total += p.ArmorSlot.Defense
	}
	return total
}

func (p *Player) TakeDamage(dmg int) int {
	actual := dmg - p.TotalDefense()
	if actual < 1 {
		actual = 1
	}
	p.HP -= actual
	if p.HP < 0 {
		p.HP = 0
	}
	return actual
}

func (p *Player) Heal(amount int) {
	p.HP += amount
	if p.HP > p.MaxHP {
		p.HP = p.MaxHP
	}
}

func (p *Player) IsAlive() bool {
	return p.HP > 0
}

func (p *Player) RollCrit() bool {
	return rand.Float64() < p.CritRate
}

func (p *Player) RollDodge() bool {
	return rand.Float64() < p.DodgeRate
}

func (p *Player) TickEffects() []string {
	var logs []string
	active := make([]ActiveEffect, 0)
	for _, eff := range p.Effects {
		switch eff.Effect {
		case Poison, Burn, Bleed:
			p.HP -= eff.Potency
			logs = append(logs, "You take "+string(eff.Effect)+" damage!")
		case Regen:
			p.Heal(eff.Potency)
			logs = append(logs, "You regenerate health.")
		}
		eff.Remaining--
		if eff.Remaining > 0 {
			active = append(active, eff)
		} else {
			logs = append(logs, string(eff.Effect)+" wears off.")
		}
	}
	p.Effects = active
	return logs
}

func (p *Player) Equip(item *Item) *Item {
	var old *Item
	switch item.Type {
	case Weapon:
		old = p.Weapon
		p.Weapon = item
	case Armor:
		old = p.ArmorSlot
		p.ArmorSlot = item
	}
	return old
}

func (p *Player) GetSkill(id string) *Skill {
	for i := range p.Skills {
		if p.Skills[i].ID == id {
			return &p.Skills[i]
		}
	}
	return nil
}

func (p *Player) TickCooldowns() {
	for i := range p.Skills {
		if p.Skills[i].CoolLeft > 0 {
			p.Skills[i].CoolLeft--
		}
	}
}