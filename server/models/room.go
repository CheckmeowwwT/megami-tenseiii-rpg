package models

type RoomType int

const (
	Normal RoomType = iota
	Shop
	Boss
	Hidden
	Safe
)

type Exit struct {
	Direction string `json:"direction"`
	RoomID    string `json:"room_id"`
	Locked    bool   `json:"locked"`
	KeyID     string `json:"key_id,omitempty"`
}

type Room struct {
	ID          string   `json:"id"`
	Name        string   `json:"name"`
	Description string   `json:"description"`
	Type        RoomType `json:"type"`
	Exits       []Exit   `json:"exits"`
	EnemyIDs    []string `json:"enemy_ids,omitempty"`
	ItemIDs     []string `json:"item_ids,omitempty"`
	NPCID       string   `json:"npc_id,omitempty"`
	Visited     bool     `json:"visited"`
	EventID     string   `json:"event_id,omitempty"`
}

func (r *Room) GetExit(direction string) *Exit {
	for i := range r.Exits {
		if r.Exits[i].Direction == direction {
			return &r.Exits[i]
		}
	}
	return nil
}

func (r *Room) UnlockExit(direction string) bool {
	exit := r.GetExit(direction)
	if exit == nil {
		return false
	}
	exit.Locked = false
	return true
}

func (r *Room) RemoveItem(itemID string) {
	for i, id := range r.ItemIDs {
		if id == itemID {
			r.ItemIDs = append(r.ItemIDs[:i], r.ItemIDs[i+1:]...)
			return
		}
	}
}