package cli

import (
	"context"
	"os"
	"regexp"
	"strings"
	"testing"

	"github.com/modelcontextprotocol/go-sdk/mcp"

	"github.com/mothylag/bitacora-cli/internal/mcpserver"
	"github.com/mothylag/bitacora-cli/internal/testpkg"
)

func TestNewWithApps(t *testing.T) {
	p := testpkg.New(t)
	p.WithApps("v1.1.0")
	t.Chdir(p.Root)
	out, err := execute("new", "convenciones", "--app", "api,web", "--no-edit")
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(out, "apps api, web") {
		t.Fatalf("output %q", out)
	}
	res, err := runNew(p.Root, "convenciones", "", "", []string{"api"})
	if err != nil {
		t.Fatal(err)
	}
	if data, _ := os.ReadFile(res.Path); !strings.Contains(string(data), "apps: [api]") {
		t.Fatalf("entry:\n%s", data)
	}
	if _, err := runNew(p.Root, "convenciones", "", "", []string{"mobile"}); err == nil || !strings.Contains(err.Error(), "mobile") {
		t.Fatalf("undeclared app: %v", err)
	}
}

func TestListByApp(t *testing.T) {
	p := testpkg.New(t)
	p.WithApps("v1.1.0")
	ids := func(app string) string {
		t.Helper()
		list, err := loadListed(p.Root, false, app)
		if err != nil {
			t.Fatal(err)
		}
		var out []string
		for _, e := range list {
			if e.Section == "convenciones" {
				out = append(out, e.ID)
			}
		}
		return strings.Join(out, ",")
	}
	if got := ids("api"); got != "conv-all,conv-api" {
		t.Fatalf("api: %q", got)
	}
	if got := ids(""); got != "conv-all,conv-api,conv-web" {
		t.Fatalf("all: %q", got)
	}
	if _, err := loadListed(p.Root, false, "mobile"); err == nil {
		t.Fatal("undeclared app accepted")
	}
	list, _ := loadListed(p.Root, false, "")
	for _, e := range list {
		if e.ID == "conv-web" && !strings.Contains(e.label(), "apps: web") {
			t.Fatalf("label %q", e.label())
		}
	}
}

func TestMCPWithApp(t *testing.T) {
	p := testpkg.New(t)
	p.WithApps("v1.1.0")
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	if err := runMCP(ctx, p.Root, "", "mobile", "", "", nil); err == nil || !strings.Contains(err.Error(), "mobile") {
		t.Fatalf("undeclared app: %v", err)
	}
	st, ct := mcp.NewInMemoryTransports()
	done := make(chan error, 1)
	go func() { done <- runMCP(ctx, p.Root, "", "api", "", "", st) }()
	cs, err := mcp.NewClient(&mcp.Implementation{Name: "test", Version: "0"}, nil).Connect(ctx, ct, nil)
	if err != nil {
		t.Fatal(err)
	}
	res, err := cs.CallTool(ctx, &mcp.CallToolParams{Name: mcpserver.ToolIndex})
	if err != nil {
		t.Fatal(err)
	}
	idx := res.Content[0].(*mcp.TextContent).Text
	if strings.Contains(idx, "conv-web") || !strings.Contains(idx, "conv-api") {
		t.Fatalf("index:\n%s", idx)
	}
	sid := regexp.MustCompile(`ses_[a-z0-9]+`).FindString(idx)
	cs.Close()
	cancel()
	<-done

	out, err := runSessionShow(p.Root, sid)
	if err != nil || !strings.Contains(out, "app:        api") {
		t.Fatalf("session show: %v\n%s", err, out)
	}
	list, err := runSessionList(p.Root, "", "", 5)
	if err != nil || !strings.Contains(list, "APP") || !strings.Contains(list, " api ") {
		t.Fatalf("session list: %v\n%s", err, list)
	}
}
