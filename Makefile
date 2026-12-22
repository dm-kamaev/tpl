publish:
	npm publish --access public;

test:
	npx jest;

test_coverage:
	npx jest --coverage;

test_badge: test_coverage
	npx jest-coverage-badges;

ci: test_badge

.PHONY: test
