package models

type Rarity int

const (
	Common Rarity = iota
	Uncommon
	Rare
	Legendary
)

type ItemType int

const (
	Weapon ItemType = iota
	Armor
	Consumable
	KeyItem
)

type StatusEffect string

const (
	Poison  StatusEffect = "poison"
	Burn    StatusEffect = "burn"
	Stun    StatusEffect = "stun"
	Bleed   StatusEffect = "bleed"
	Regen   StatusEffect = "regen"
)

type Item struct {
	ID          string            `json:"id"`
	Name        string            `json:"name"`
	Description string            `json:"description"`
	Type        ItemType          `json:"type"`
	Rarity      Rarity            `json:"rarity"`
	Attack      int               `json:"attack,omitempty"`
	Defense     int               `json:"defense,omitempty"`
	HealAmount  int               `json:"heal_amount,omitempty"`
	Effect      StatusEffect      `json:"effect,omitempty"`
	EffectDur   int               `json:"effect_duration,omitempty"`
	Value       int               `json:"value"` // gold worth
	Stackable   bool              `json:"stackable"`
	MaxStack    int               `json:"max_stack,omitempty"`
}

type InventorySlot struct {
	Item     *Item `json:"item"`
	Quantity int   `json:"quantity"`
}

type Inventory struct {
	Slots    []InventorySlot `json:"slots"`
	MaxSlots int             `json:"max_slots"`
	Gold     int             `json:"gold"`
}

func NewInventory(size int) *Inventory {
	return &Inventory{
		Slots:    make([]InventorySlot, 0),
		MaxSlots: size,
		Gold:     0,
	}
}

func (inv *Inventory) AddItem(item *Item, qty int) bool {
	if item.Stackable {
		for i := range inv.Slots {
			if inv.Slots[i].Item.ID == item.ID {
				inv.Slots[i].Quantity += qty
				if item.MaxStack > 0 && inv.Slots[i].Quantity > item.MaxStack {
					inv.Slots[i].Quantity = item.MaxStack
				}
				return true
			}
		}
	}
	if len(inv.Slots) >= inv.MaxSlots {
		return false
	}
	inv.Slots = append(inv.Slots, InventorySlot{Item: item, Quantity: qty})
	return true
}

func (inv *Inventory) RemoveItem(itemID string, qty int) bool {
	for i := range inv.Slots {
		if inv.Slots[i].Item.ID == itemID {
			inv.Slots[i].Quantity -= qty
			if inv.Slots[i].Quantity <= 0 {
				inv.Slots = append(inv.Slots[:i], inv.Slots[i+1:]...)
			}
			return true
		}
	}
	return false
}

func (inv *Inventory) HasItem(itemID string) bool {
	for _, slot := range inv.Slots {
		if slot.Item.ID == itemID {
			return true
		}
	}
	return false
}