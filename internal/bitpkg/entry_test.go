package bitpkg

import (
	"errors"
	"strings"
	"testing"
)

const sampleEntry = `---
id: arch-01JD8K
section: arquitectura
status: active
layer: interna
supersedes: tech-01J9X2
scope: [servicio-pagos, servicio-ordenes]
tags: [grpc]
author: ana
critical: true
---
# La comunicación interna usa gRPC

Motivo: latencia y contratos tipados.
`

func TestParseEntry(t *testing.T) {
	e, err := ParseEntry([]byte(sampleEntry))
	if err != nil {
		t.Fatal(err)
	}
	if e.ID != "arch-01JD8K" || e.Title != "La comunicación interna usa gRPC" || !e.Critical {
		t.Fatalf("unexpected entry: %+v", e)
	}
	if len(e.Supersedes) != 1 || e.Supersedes[0] != "tech-01J9X2" {
		t.Fatalf("scalar supersedes not accepted: %v", e.Supersedes)
	}
	if len(e.Scope) != 2 {
		t.Fatalf("scope = %v", e.Scope)
	}
	if !strings.HasPrefix(e.Body, "# La comunicación") {
		t.Fatalf("body = %q", e.Body)
	}
	if err := e.Validate(NewConfig("p"), "arquitectura", "arch-01JD8K.md"); err != nil {
		t.Fatal(err)
	}
}

func TestParseEntryErrors(t *testing.T) {
	if _, err := ParseEntry([]byte("# no frontmatter")); !errors.Is(err, ErrNoFrontmatter) {
		t.Fatalf("want ErrNoFrontmatter, got %v", err)
	}
	if _, err := ParseEntry([]byte("---\nid: x\n")); err == nil {
		t.Fatal("unclosed frontmatter should fail")
	}
}

func TestEntryValidate(t *testing.T) {
	cfg := NewConfig("p")
	base := func() *Entry {
		return &Entry{ID: "arch-1", Section: "arquitectura", Status: StatusActive, Layer: "interna", Author: "a"}
	}
	cases := map[string]func(e *Entry) (dir, file string){
		"file mismatch":   func(e *Entry) (string, string) { return "arquitectura", "other.md" },
		"dir mismatch":    func(e *Entry) (string, string) { return "convenciones", "arch-1.md" },
		"unknown status":  func(e *Entry) (string, string) { e.Status = "activa"; return "arquitectura", "arch-1.md" },
		"unknown layer":   func(e *Entry) (string, string) { e.Layer = "secreta"; return "arquitectura", "arch-1.md" },
		"missing author":  func(e *Entry) (string, string) { e.Author = ""; return "arquitectura", "arch-1.md" },
		"unknown section": func(e *Entry) (string, string) { e.Section = "otra"; return "otra", "arch-1.md" },
	}
	for name, mutate := range cases {
		e := base()
		dir, file := mutate(e)
		if err := e.Validate(cfg, dir, file); err == nil {
			t.Errorf("%s: expected error", name)
		}
	}
}

func TestEntryApps(t *testing.T) {
	e, err := ParseEntry([]byte("---\nid: arch-1\nsection: arquitectura\nstatus: active\nlayer: interna\napps: [api, web]\nauthor: a\n---\n# T\n"))
	if err != nil {
		t.Fatal(err)
	}
	if strings.Join(e.Apps, ",") != "api,web" {
		t.Fatalf("apps = %v", e.Apps)
	}
	withApps := NewConfig("p")
	withApps.Apps = []string{"api", "web", "mobile"}
	if err := e.Validate(withApps, "arquitectura", "arch-1.md"); err != nil {
		t.Fatalf("declared apps: %v", err)
	}
	if err := e.Validate(NewConfig("p"), "arquitectura", "arch-1.md"); err == nil {
		t.Fatal("apps without config.apps should fail")
	}
	e.Apps = StringList{"api", "worker"}
	if err := e.Validate(withApps, "arquitectura", "arch-1.md"); err == nil || !strings.Contains(err.Error(), "worker") {
		t.Fatalf("undeclared app should fail naming it, got %v", err)
	}
	if !e.AppliesTo("api") || e.AppliesTo("mobile") {
		t.Fatal("AppliesTo should match the entry's apps")
	}
	e.Apps = nil
	if !e.AppliesTo("mobile") || !e.AppliesTo("") {
		t.Fatal("an entry without apps applies to every app")
	}
}

func TestConfigApps(t *testing.T) {
	c := NewConfig("p")
	if err := c.Validate(); err != nil {
		t.Fatalf("apps are optional: %v", err)
	}
	c.Apps = []string{"api", "web"}
	if err := c.Validate(); err != nil {
		t.Fatal(err)
	}
	for _, bad := range [][]string{{"api", "api"}, {"Web"}, {""}} {
		c.Apps = bad
		if err := c.Validate(); err == nil {
			t.Errorf("apps %q should be invalid", bad)
		}
	}
}
