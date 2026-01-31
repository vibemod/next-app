.PHONY: project init install setup clean qa lint dev build start

# Project setup
project: install setup

init:
	cp .env.example .env

install:
	npm install

setup:
	@echo "OK"

clean:
	rm -rf .next node_modules

# QA
qa: lint

lint:
	npm run lint

# Development
dev:
	npm run dev

# Build & Preview
build:
	npm run build

start:
	npm run start
