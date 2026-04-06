package game

import "server/models"

func buildItems() map[string]*models.Item {
	return map[string]*models.Item{
		// Weapons
		"rusty_sword":    {ID: "rusty_sword", Name: "Rusty Sword", Description: "Barely holds an edge.", Type: models.Weapon, Rarity: models.Common, Attack: 5, Value: 10},
		"iron_blade":     {ID: "iron_blade", Name: "Iron Blade", Description: "Solid and dependable.", Type: models.Weapon, Rarity: models.Uncommon, Attack: 10, Value: 50},
		"shadow_dagger":  {ID: "shadow_dagger", Name: "Shadow Dagger", Description: "Hums with dark energy.", Type: models.Weapon, Rarity: models.Rare, Attack: 16, Value: 150},
		"hellfire_staff": {ID: "hellfire_staff", Name: "Hellfire Staff", Description: "Flames dance at the tip.", Type: models.Weapon, Rarity: models.Rare, Attack: 14, Value: 140},
		"doom_axe":       {ID: "doom_axe", Name: "Doom Axe", Description: "Impossibly heavy. Impossibly sharp.", Type: models.Weapon, Rarity: models.Legendary, Attack: 24, Value: 500},

		// Armor
		"leather_vest":   {ID: "leather_vest", Name: "Leather Vest", Description: "Better than nothing.", Type: models.Armor, Rarity: models.Common, Defense: 4, Value: 15},
		"chain_mail":     {ID: "chain_mail", Name: "Chain Mail", Description: "Rattles when you walk.", Type: models.Armor, Rarity: models.Uncommon, Defense: 8, Value: 80},
		"dark_plate":     {ID: "dark_plate", Name: "Dark Plate", Description: "Absorbs light around it.", Type: models.Armor, Rarity: models.Rare, Defense: 14, Value: 200},

		// Consumables
		"health_potion":  {ID: "health_potion", Name: "Health Potion", Description: "Restores 30 HP.", Type: models.Consumable, Rarity: models.Common, HealAmount: 30, Value: 20, Stackable: true, MaxStack: 10},
		"greater_potion": {ID: "greater_potion", Name: "Greater Potion", Description: "Restores 70 HP.", Type: models.Consumable, Rarity: models.Uncommon, HealAmount: 70, Value: 60, Stackable: true, MaxStack: 5},
		"mana_elixir":    {ID: "mana_elixir", Name: "Mana Elixir", Description: "Restores 40 Mana.", Type: models.Consumable, Rarity: models.Common, HealAmount: 40, Value: 25, Stackable: true, MaxStack: 10},
		"regen_herb":     {ID: "regen_herb", Name: "Regen Herb", Description: "Heals over time.", Type: models.Consumable, Rarity: models.Uncommon, HealAmount: 50, Effect: models.Regen, EffectDur: 5, Value: 40, Stackable: true, MaxStack: 5},

		// Key items
		"crypt_key":      {ID: "crypt_key", Name: "Crypt Key", Description: "Cold to the touch.", Type: models.KeyItem, Rarity: models.Rare, Value: 0},
		"throne_key":     {ID: "throne_key", Name: "Throne Room Key", Description: "Gold and heavy.", Type: models.KeyItem, Rarity: models.Legendary, Value: 0},
		"hidden_gem":     {ID: "hidden_gem", Name: "Mysterious Gem", Description: "Pulses with inner light.", Type: models.KeyItem, Rarity: models.Legendary, Value: 999},
	}
}

func buildEnemies() map[string]*models.EnemyTemplate {
	return map[string]*models.EnemyTemplate{
		"rat": {
			ID: "rat", Name: "Giant Rat", Description: "Red-eyed and vicious.",
			Tier: models.Fodder, BaseHP: 25, BaseAttack: 6, BaseDefense: 2, Speed: 10,
			XPReward: 15, GoldReward: 5,
			LootTable: []models.LootEntry{{ItemID: "health_potion", DropChance: 0.3}},
		},
		"skeleton": {
			ID: "skeleton", Name: "Skeleton", Description: "Bones rattle as it advances.",
			Tier: models.Fodder, BaseHP: 40, BaseAttack: 10, BaseDefense: 5, Speed: 7,
			XPReward: 25, GoldReward: 12,
			LootTable:  []models.LootEntry{{ItemID: "health_potion", DropChance: 0.4}, {ItemID: "iron_blade", DropChance: 0.1}},
			Weakness:   models.Burn,
		},
		"shadow": {
			ID: "shadow", Name: "Shadow Wraith", Description: "A shape of pure darkness.",
			Tier: models.Elite, BaseHP: 70, BaseAttack: 16, BaseDefense: 4, Speed: 14,
			XPReward: 50, GoldReward: 30,
			LootTable:  []models.LootEntry{{ItemID: "shadow_dagger", DropChance: 0.15}, {ItemID: "greater_potion", DropChance: 0.4}},
			Resistance: models.Poison,
		},
		"golem": {
			ID: "golem", Name: "Stone Golem", Description: "The ground shakes with each step.",
			Tier: models.Elite, BaseHP: 100, BaseAttack: 20, BaseDefense: 15, Speed: 3,
			XPReward: 70, GoldReward: 50,
			LootTable:  []models.LootEntry{{ItemID: "chain_mail", DropChance: 0.2}, {ItemID: "greater_potion", DropChance: 0.5}},
			Weakness:   models.Stun,
		},
		"vampire": {
			ID: "vampire", Name: "Vampire Lord", Description: "Pale, ancient, hungry.",
			Tier: models.MiniBoss, BaseHP: 150, BaseAttack: 22, BaseDefense: 10, Speed: 12,
			XPReward: 120, GoldReward: 100,
			LootTable:  []models.LootEntry{{ItemID: "dark_plate", DropChance: 0.3}, {ItemID: "throne_key", DropChance: 1.0}},
			Weakness:   models.Burn,
		},
		"demon_king": {
			ID: "demon_king", Name: "The Demon King", Description: "The dungeon itself bows to him.",
			Tier: models.FinalBoss, BaseHP: 300, BaseAttack: 30, BaseDefense: 18, Speed: 10,
			XPReward: 500, GoldReward: 999,
			LootTable:  []models.LootEntry{{ItemID: "doom_axe", DropChance: 1.0}},
		},
	}
}

func buildWorld() map[string]*models.Room {
	return map[string]*models.Room{
		"entrance": {
			ID: "entrance", Name: "Dungeon Entrance", Type: models.Safe,
			Description: "Torchlight flickers across damp stone walls. A cold draft pulls you deeper.",
			Exits:       []models.Exit{{Direction: "north", RoomID: "hallway"}},
			ItemIDs:     []string{"rusty_sword", "health_potion"},
		},
		"hallway": {
			ID: "hallway", Name: "Crumbling Hallway", Type: models.Normal,
			Description: "The ceiling sags. Rat bones crunch underfoot.",
			Exits: []models.Exit{
				{Direction: "south", RoomID: "entrance"},
				{Direction: "north", RoomID: "crossroads"},
				{Direction: "east", RoomID: "storage"},
			},
			EnemyIDs: []string{"rat", "rat"},
		},
		"storage": {
			ID: "storage", Name: "Old Storage Room", Type: models.Normal,
			Description: "Broken crates and rusted chains. Something glints in the corner.",
			Exits:       []models.Exit{{Direction: "west", RoomID: "hallway"}},
			ItemIDs:     []string{"leather_vest", "health_potion", "health_potion"},
		},
		"crossroads": {
			ID: "crossroads", Name: "The Crossroads", Type: models.Normal,
			Description: "Three passages branch off. Scratching sounds come from the west.",
			Exits: []models.Exit{
				{Direction: "south", RoomID: "hallway"},
				{Direction: "west", RoomID: "catacombs"},
				{Direction: "east", RoomID: "chapel"},
				{Direction: "north", RoomID: "great_hall"},
			},
		},
		"catacombs": {
			ID: "catacombs", Name: "The Catacombs", Type: models.Normal,
			Description: "Skulls line the walls in neat rows. Not all of them are empty-eyed.",
			Exits: []models.Exit{
				{Direction: "east", RoomID: "crossroads"},
				{Direction: "north", RoomID: "crypt"},
			},
			EnemyIDs: []string{"skeleton", "skeleton"},
		},
		"crypt": {
			ID: "crypt", Name: "Sealed Crypt", Type: models.Normal,
			Description: "A sarcophagus dominates the room. The lid is slightly ajar.",
			Exits: []models.Exit{
				{Direction: "south", RoomID: "catacombs"},
				{Direction: "west", RoomID: "hidden_chamber", Locked: true, KeyID: "crypt_key"},
			},
			EnemyIDs: []string{"shadow"},
			ItemIDs:  []string{"crypt_key", "greater_potion"},
		},
		"hidden_chamber": {
			ID: "hidden_chamber", Name: "Hidden Chamber", Type: models.Hidden,
			Description: "A forgotten room. A pedestal holds something that glows.",
			Exits:       []models.Exit{{Direction: "east", RoomID: "crypt"}},
			ItemIDs:     []string{"hidden_gem", "hellfire_staff"},
		},
		"chapel": {
			ID: "chapel", Name: "Desecrated Chapel", Type: models.Normal,
			Description: "Pews overturned. The altar is stained dark. A merchant huddles in the corner.",
			Exits: []models.Exit{
				{Direction: "west", RoomID: "crossroads"},
				{Direction: "north", RoomID: "library"},
			},
			NPCID: "shady_merchant",
		},
		"library": {
			ID: "library", Name: "Ruined Library", Type: models.Normal,
			Description: "Books rot on shelves. A golem guards the northern passage.",
			Exits: []models.Exit{
				{Direction: "south", RoomID: "chapel"},
				{Direction: "north", RoomID: "tower"},
			},
			EnemyIDs: []string{"golem"},
			ItemIDs:  []string{"mana_elixir", "regen_herb"},
		},
		"tower": {
			ID: "tower", Name: "Watchtower", Type: models.Normal,
			Description: "Wind howls through broken windows. You can see the whole dungeon from here.",
			Exits: []models.Exit{
				{Direction: "south", RoomID: "library"},
				{Direction: "west", RoomID: "great_hall"},
			},
			ItemIDs: []string{"chain_mail"},
		},
		"great_hall": {
			ID: "great_hall", Name: "The Great Hall", Type: models.Normal,
			Description: "Faded banners hang from pillars. Something powerful waits in the shadows.",
			Exits: []models.Exit{
				{Direction: "south", RoomID: "crossroads"},
				{Direction: "east", RoomID: "tower"},
				{Direction: "north", RoomID: "vampire_lair"},
			},
			EnemyIDs: []string{"shadow", "skeleton"},
			ItemIDs:  []string{"greater_potion"},
		},
		"vampire_lair": {
			ID: "vampire_lair", Name: "Vampire's Lair", Type: models.Boss,
			Description: "Candelabras cast long shadows. A figure sits on a throne of bones.",
			Exits: []models.Exit{
				{Direction: "south", RoomID: "great_hall"},
				{Direction: "north", RoomID: "throne_room", Locked: true, KeyID: "throne_key"},
			},
			EnemyIDs: []string{"vampire"},
		},
		"throne_room": {
			ID: "throne_room", Name: "The Throne Room", Type: models.Boss,
			Description: "Hellfire erupts from cracks in the floor. The Demon King rises.",
			Exits:    []models.Exit{{Direction: "south", RoomID: "vampire_lair"}},
			EnemyIDs: []string{"demon_king"},
		},
	}
}