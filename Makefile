.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1897 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1897 demo
grafico:
	./bin/ara1897 grafico assets/grafico.svg
serve:
	./bin/ara1897 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1897 grafico /tmp/ara1897-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1897-grafico-check.svg
	./bin/ara1897 demo > /dev/null
	./bin/ara1897 plan exemplo/stops.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
