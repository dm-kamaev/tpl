publish:
	npm publish --access public;

test_types:
	npx tsc --noEmit -p tsconfig.type-tests.json;

test:
	npx jest;

test_coverage:
	npx jest --coverage;

test_badge: test_coverage
	npx jest-coverage-badges;

ci: test_types test_badge

.PHONY: test test_types
