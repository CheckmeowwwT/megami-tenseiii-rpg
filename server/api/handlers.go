package api

import (
	"encoding/json"
	"net/http"
)

type ClassInfo struct {
	ID          string `json:"id"`
	Name        string `json:"name"`
	Description string `json:"description"`
	HP          int    `json:"hp"`
	Mana        int    `json:"mana"`
	Attack      int    `json:"attack"`
	Defense     int    `json:"defense"`
	Speed       int    `json:"speed"`
}

func HandleHealth(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
}

func HandleClasses(w http.ResponseWriter, r *http.Request) {
	classes := []ClassInfo{
		{
			ID: "warrior", Name: "Warrior",
			Description: "Heavy armor, high HP, counter attacks. Reliable and hard to kill.",
			HP: 120, Mana: 30, Attack: 14, Defense: 10, Speed: 8,
		},
		{
			ID: "mage", Name: "Mage",
			Description: "Devastating AoE spells, high mana pool. Glass cannon.",
			HP: 70, Mana: 100, Attack: 8, Defense: 5, Speed: 10,
		},
		{
			ID: "rogue", Name: "Rogue",
			Description: "Critical hits, poison, evasion. High risk, high reward.",
			HP: 85, Mana: 50, Attack: 12, Defense: 6, Speed: 14,
		},
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(classes)
}