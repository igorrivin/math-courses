LATEX = pdflatex
FLAGS = -interaction=nonstopmode -halt-on-error -file-line-error
EDITIONS = hypothesis_testing_quiz_student hypothesis_testing_quiz_instructor

.PHONY: all clean
all: $(addsuffix .pdf,$(EDITIONS))

hypothesis_testing_quiz_%.pdf: %.tex quiz.tex
	$(LATEX) $(FLAGS) -jobname=hypothesis_testing_quiz_$* $<
	$(LATEX) $(FLAGS) -jobname=hypothesis_testing_quiz_$* $<

clean:
	$(RM) $(addsuffix .aux,$(EDITIONS)) $(addsuffix .log,$(EDITIONS)) $(addsuffix .out,$(EDITIONS))
