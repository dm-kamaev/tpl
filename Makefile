publish:
	npm publish --access public;

typecheck:
	npx tsc --noEmit;

test_types:
	npx tsc --noEmit -p tsconfig.type-tests.json;

test:
	npx jest;

test_coverage:
	npx jest --coverage;

test_badge: test_coverage
	npx jest-coverage-badges;

ci: typecheck test_types test_badge

.PHONY: test typecheck test_types
