package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"

	"server/game"
	"server/models"
)

func main() {
	reader := bufio.NewReader(os.Stdin)

	fmt.Println("════════════════════════════════════")
	fmt.Println("       DUNGEON OF THE DEMON KING    ")
	fmt.Println("════════════════════════════════════")
	fmt.Println()

	fmt.Print("Enter your name: ")
	name, _ := reader.ReadString('\n')
	name = strings.TrimSpace(name)
	if name == "" {
		name = "Hero"
	}

	fmt.Println()
	fmt.Println("Choose your class:")
	fmt.Println("  [1] Warrior - Tank, high HP, counter attacks")
	fmt.Println("  [2] Mage    - AoE spells, glass cannon")
	fmt.Println("  [3] Rogue   - Crits, poison, evasion")
	fmt.Print("> ")

	classInput, _ := reader.ReadString('\n')
	classInput = strings.TrimSpace(classInput)

	var class models.PlayerClass
	switch classInput {
	case "2", "mage":
		class = models.Mage
	case "3", "rogue":
		class = models.Rogue
	default:
		class = models.Warrior
	}

	gs := game.NewGame(name, class)
	printMessages(gs.Messages)

	for {
		fmt.Print("\n> ")
		input, err := reader.ReadString('\n')
		if err != nil {
			break
		}
		input = strings.TrimSpace(input)
		if input == "quit" || input == "exit" {
			fmt.Println("Farewell.")
			break
		}
		if input == "" {
			continue
		}

		gs.ProcessCommand(input)
		printMessages(gs.Messages)

		if gs.Phase == game.PhaseGameOver {
			fmt.Println("\n[GAME OVER] Type 'exit' to quit.")
		}
		if gs.Phase == game.PhaseVictory {
			fmt.Println("\n[VICTORY] You conquered the dungeon!")
		}
	}
}

func printMessages(msgs []game.GameMessage) {
	for _, m := range msgs {
		prefix := ""
		switch m.Type {
		case "narration":
			prefix = "  "
		case "combat":
			prefix = "⚔ "
		case "loot":
			prefix = "★ "
		case "system":
			prefix = "⟩ "
		case "error":
			prefix = "✗ "
		}
		fmt.Println(prefix + m.Text)
	}
}