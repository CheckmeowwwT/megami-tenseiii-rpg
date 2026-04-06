package models

type EnemyTier int

const (
	Fodder EnemyTier = iota
	Elite
	MiniBoss
	FinalBoss
)

type LootEntry struct {
	ItemID     string  `json:"item_id"`
	DropChance float64 `json:"drop_chance"` // 0.0 - 1.0
}

type EnemyTemplate struct {
	ID          string       `json:"id"`
	Name        string       `json:"name"`
	Description string       `json:"description"`
	Tier        EnemyTier    `json:"tier"`
	BaseHP      int          `json:"base_hp"`
	BaseAttack  int          `json:"base_attack"`
	BaseDefense int          `json:"base_defense"`
	Speed       int          `json:"speed"`
	XPReward    int          `json:"xp_reward"`
	GoldReward  int          `json:"gold_reward"`
	LootTable   []LootEntry  `json:"loot_table"`
	Abilities   []string     `json:"abilities,omitempty"`
	Weakness    StatusEffect `json:"weakness,omitempty"`
	Resistance  StatusEffect `json:"resistance,omitempty"`
}

type ActiveEffect struct {
	Effect    StatusEffect `json:"effect"`
	Remaining int          `json:"remaining"` // turns left
	Potency   int          `json:"potency"`   // damage/heal per tick
}

type Enemy struct {
	Template  *EnemyTemplate `json:"template"`
	CurrentHP int            `json:"current_hp"`
	MaxHP     int            `json:"max_hp"`
	Attack    int            `json:"attack"`
	Defense   int            `json:"defense"`
	Effects   []ActiveEffect `json:"effects"`
	Level     int            `json:"level"`
}

func NewEnemy(tmpl *EnemyTemplate, level int) *Enemy {
	scale := 1.0 + float64(level-1)*0.15
	hp := int(float64(tmpl.BaseHP) * scale)
	return &Enemy{
		Template:  tmpl,
		CurrentHP: hp,
		MaxHP:     hp,
		Attack:    int(float64(tmpl.BaseAttack) * scale),
		Defense:   int(float64(tmpl.BaseDefense) * scale),
		Effects:   make([]ActiveEffect, 0),
		Level:     level,
	}
}

func (e *Enemy) IsAlive() bool {
	return e.CurrentHP > 0
}

func (e *Enemy) TakeDamage(dmg int) int {
	actual := dmg - e.Defense
	if actual < 1 {
		actual = 1
	}
	e.CurrentHP -= actual
	if e.CurrentHP < 0 {
		e.CurrentHP = 0
	}
	return actual
}

func (e *Enemy) TickEffects() []string {
	var logs []string
	active := make([]ActiveEffect, 0)
	for _, eff := range e.Effects {
		switch eff.Effect {
		case Poison, Burn, Bleed:
			e.CurrentHP -= eff.Potency
			logs = append(logs, e.Template.Name+" takes "+string(eff.Effect)+" damage")
		}
		eff.Remaining--
		if eff.Remaining > 0 {
			active = append(active, eff)
		} else {
			logs = append(logs, e.Template.Name+"'s "+string(eff.Effect)+" wears off")
		}
	}
	e.Effects = active
	return logs
}

func (e *Enemy) HasEffect(effect StatusEffect) bool {
	for _, eff := range e.Effects {
		if eff.Effect == effect {
			return true
		}
	}
	return false
}