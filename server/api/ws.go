package api

import (
	"encoding/json"
	"log"
	"net/http"
	"sync"

	"server/game"
	"server/models"

	"github.com/gorilla/websocket"
)

var upgrader = websocket.Upgrader{
	CheckOrigin: func(r *http.Request) bool { return true },
}

type Session struct {
	Game *game.GameState
	Conn *websocket.Conn
	mu   sync.Mutex
}

type InMessage struct {
	Action string `json:"action"` // "new_game", "command"
	// new_game fields
	PlayerName string `json:"player_name,omitempty"`
	ClassStr   string `json:"class,omitempty"`
	// command fields
	Command string `json:"command,omitempty"`
}

type OutMessage struct {
	Type     string              `json:"type"` // "state", "error"
	State    *ClientState        `json:"state,omitempty"`
	Error    string              `json:"error,omitempty"`
}

type ClientState struct {
	Player   *models.Player       `json:"player"`
	Phase    string               `json:"phase"`
	Messages []game.GameMessage   `json:"messages"`
	Room     *ClientRoom          `json:"room"`
	Combat   *game.CombatState    `json:"combat,omitempty"`
}

type ClientRoom struct {
	ID          string   `json:"id"`
	Name        string   `json:"name"`
	Description string   `json:"description"`
	Exits       []string `json:"exits"`
	Items       []string `json:"items"`
	HasNPC      bool     `json:"has_npc"`
}

func HandleWebSocket(w http.ResponseWriter, r *http.Request) {
	conn, err := upgrader.Upgrade(w, r, nil)
	if err != nil {
		log.Printf("ws upgrade error: %v", err)
		return
	}
	defer conn.Close()

	session := &Session{Conn: conn}
	log.Println("client connected")

	for {
		_, raw, err := conn.ReadMessage()
		if err != nil {
			log.Printf("ws read error: %v", err)
			return
		}

		var msg InMessage
		if err := json.Unmarshal(raw, &msg); err != nil {
			session.sendError("invalid message format")
			continue
		}

		switch msg.Action {
		case "new_game":
			class := parseClass(msg.ClassStr)
			name := msg.PlayerName
			if name == "" {
				name = "Hero"
			}
			session.Game = game.NewGame(name, class)
			session.sendState()

		case "command":
			if session.Game == nil {
				session.sendError("no active game - send new_game first")
				continue
			}
			session.Game.ProcessCommand(msg.Command)
			session.sendState()

		default:
			session.sendError("unknown action: " + msg.Action)
		}
	}
}

func (s *Session) sendState() {
	s.mu.Lock()
	defer s.mu.Unlock()

	gs := s.Game
	room := gs.Rooms[gs.Player.RoomID]

	exits := make([]string, 0)
	for _, e := range room.Exits {
		label := e.Direction
		if e.Locked {
			label += " (locked)"
		}
		exits = append(exits, label)
	}

	items := make([]string, 0)
	for _, id := range room.ItemIDs {
		if item, ok := gs.Items[id]; ok {
			items = append(items, item.Name)
		}
	}

	out := OutMessage{
		Type: "state",
		State: &ClientState{
			Player:   gs.Player,
			Phase:    phaseName(gs.Phase),
			Messages: gs.Messages,
			Room: &ClientRoom{
				ID:          room.ID,
				Name:        room.Name,
				Description: room.Description,
				Exits:       exits,
				Items:       items,
				HasNPC:      room.NPCID != "",
			},
			Combat: gs.Combat,
		},
	}

	data, err := json.Marshal(out)
	if err != nil {
		log.Printf("marshal error: %v", err)
		return
	}
	s.Conn.WriteMessage(websocket.TextMessage, data)
}

func (s *Session) sendError(msg string) {
	s.mu.Lock()
	defer s.mu.Unlock()

	out := OutMessage{Type: "error", Error: msg}
	data, _ := json.Marshal(out)
	s.Conn.WriteMessage(websocket.TextMessage, data)
}

func parseClass(s string) models.PlayerClass {
	switch s {
	case "mage":
		return models.Mage
	case "rogue":
		return models.Rogue
	default:
		return models.Warrior
	}
}

func phaseName(p game.GamePhase) string {
	switch p {
	case game.PhaseExplore:
		return "explore"
	case game.PhaseCombat:
		return "combat"
	case game.PhaseDialogue:
		return "dialogue"
	case game.PhaseGameOver:
		return "game_over"
	case game.PhaseVictory:
		return "victory"
	}
	return "unknown"
}