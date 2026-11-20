LATEXMK ?= latexmk
FLAGS = -pdf -interaction=nonstopmode -halt-on-error

.PHONY: all clean
all: probability_project_guide.pdf probability_project_rubrics.pdf

probability_project_guide.pdf: project_guide.tex preamble.tex
	$(LATEXMK) $(FLAGS) -jobname=probability_project_guide project_guide.tex

probability_project_rubrics.pdf: project_rubrics.tex preamble.tex
	$(LATEXMK) $(FLAGS) -jobname=probability_project_rubrics project_rubrics.tex

clean:
	$(LATEXMK) -c -jobname=probability_project_guide project_guide.tex
	$(LATEXMK) -c -jobname=probability_project_rubrics project_rubrics.tex
