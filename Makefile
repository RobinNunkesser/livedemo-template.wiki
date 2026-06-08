.PHONY: preview install

PYTHON ?= python3
VENV_DIR ?= .preview-venv
VENV_PYTHON := $(VENV_DIR)/bin/python

install:
	@test -x $(VENV_PYTHON) || $(PYTHON) -m venv $(VENV_DIR)
	@$(VENV_PYTHON) -c "import grip" 2>/dev/null || $(VENV_PYTHON) -m pip install grip

preview: install
	$(VENV_PYTHON) -m grip --browser .
