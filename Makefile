.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1585 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1585 demo
grafico:
	./bin/ara1585 grafico assets/grafico.svg
serve:
	./bin/ara1585 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1585 grafico /tmp/ara1585-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1585-grafico-check.svg
	./bin/ara1585 demo > /dev/null
	./bin/ara1585 track exemplo/tickets.json > /dev/null
clean:
	rm -rf target __pycache__ node_modules dist bin/.ara1585-bin
	find . -name __pycache__ -type d -prune -exec rm -rf {} + 2>/dev/null || true
