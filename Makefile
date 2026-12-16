install:
	npm ci

build:
	npm run build

format:
	npm run format

test:
	npm run test

test-coverage:
	npm run test-coverage

lint:
	npm run lint
	npm run format:check

lint-fix:
	npm run lint-fix

typecheck:
	npm run typecheck
