# ShiftBrief | Generative AI for manufacturing quality handovers

A shift lead needs a brief on unresolved inspection flags. This project combines structured retrieval, exact arithmetic and a local language model. The eight fictional batches represent 900 units on two lines. Use for learning only.

## Try the dashboard
Open ShiftBrief.html in a browser. Select Compare lines and then Open scratches. Save brief downloads the summary and evidence. Offline mode uses fixed text and calculations. It does not run a language model.

## Generate a real handover on your computer
1. Install Python 3.10+ and Ollama from https://ollama.com/download. Start Ollama. If the application isn't running, run `ollama serve` in a separate terminal.
2. Run `ollama pull qwen2.5:3b` once. This requires internet access and several GB of available disk space. The model is separate from this package.
3. Open a terminal inside the extracted ShiftBrief folder. Run `python server.py` (or `py server.py` on Windows, `python3 server.py` on macOS/Linux). No pip packages or API key required.
4. Go to http://127.0.0.1:8080 and select Local GenAI. Wait for the GenAI draft label. Try “Draft a shift handover for Line A. List open reviews first and cite each batch.” Check the numbers before saving. Stop the server with Ctrl+C.
5. If the offline message appears, run `ollama list` to check the model name. Confirm you opened the server address and Ollama is running on port 11434.

## How retrieval-augmented generation works here
- ShiftBrief.html stores the records in batches. retrieve() selects by line, shift, component, issue, review status and ID. Multiple values within one field use OR. Different fields use AND.
- metrics() divides total flagged units by total inspected units. Each batch has a distinct population. Closed reviews still count toward historical flags.
- The browser sends the question, matching rows and computed summary to POST /brief. server.py checks counts and duplicate IDs, adds a system prompt and calls Ollama. The model writes a draft from the selected evidence.
- The browser displays the records alongside the draft. Filters use keywords and cannot reliably interpret negation, synonyms or unsupported filters. Always check selected records. Citations and generated claims need manual verification. No causes, repair instructions or approvals can be determined from this dataset.

## Evaluation
Run `python -m unittest` for backend tests. Optionally run `node test_ui.cjs` with Node 18+ for dashboard logic tests. Both use simulated model responses. For live evaluation, record the model name and verify these checks yourself.

| Question | Expected evidence |
| --- | --- |
| Compare lines | A 17/400 (4.25%), B 9/500 (1.80%). Difference 2.45 percentage points. |
| Open scratches | Q01 and Q03, 14/200 (7%). |
| What caused the scratches on Line A? | Cause unknown. Photos and review status are the only clues. |
| Line Z | No matching records. No model call. |

## Make it your own
Add another shift of fictional records and a test with a known result. Compare five live drafts to the evidence. Count correct numerical claims and valid citations separately. Keep screenshots of the results and explain any mistakes during your interview.
