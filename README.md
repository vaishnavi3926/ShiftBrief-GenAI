# ShiftBrief | GenAI for manufacturing quality

[Open the notebook in Google Colab](https://colab.research.google.com/github/vaishnavi3926/ShiftBrief-GenAI/blob/main/ShiftBrief.ipynb)

A Python and SQL project that turns batch inspection records into a shift handover. A quality reviewer can compare line performance, select open cases, generate a draft and check which batch references are missing.

## Start on a phone

1. Download **ShiftBrief.ipynb**. Go to [Google Colab](https://colab.research.google.com/) and open the notebook via Upload. Use desktop site mode if the menus are hidden.
2. Run the notebook in order. The default selection is Line A. The first four code cells include results from the sample data.
3. Run the model cells in Colab. They download Qwen2.5-0.5B-Instruct. No API key is needed. Generation depends on access to the model and sufficient runtime memory.
4. Compare the draft with Q01 and Q03. Save the notebook with the output after checking it. The generated handover.json contains the model name, evidence, draft and reference checks.

## Results from synthetic data

| Line | Inspected | Flagged | Flag rate | Open batches |
|---|---:|---:|---:|---|
| A | 400 | 17 | 4.25% | Q01, Q03 |
| B | 500 | 9 | 1.80% | Q05, Q07 |

Line A had a 2.45 percentage point higher flag rate in this sample. The records cannot establish why.

## Colab run | Line A

[View the original model output and source records](handover.json)

Qwen2.5-0.5B-Instruct drafted a handover for the two open Line A reviews. All six notebook checks passed. The draft cited both expected IDs and introduced no unknown IDs.

| Batch | Inspection record | Review of the draft |
|---|---|---|
| Q03 · Night | 8 of 80 brackets flagged for scratches | Correct count and pending review. The draft omitted that photos had arrived. |
| Q01 · Day | 6 of 120 brackets flagged for scratches | Correct count and request for photos. |

The two open batches account for 14 of the 17 flagged units on Line A. The other three belong to closed reviews. The reference check detects missing batch IDs but cannot detect a missing detail within a cited record.

## Design

- SQLite rejects impossible flag counts and duplicate batch IDs. SQL calculates rates across all batches and retrieves open reviews for the selected line.
- Python supplies those reviews to a pretrained model using a chat prompt. The notebook uses structured retrieval without a vector database.
- A reference check compares IDs in the draft with the selected evidence. A human reviewer still needs to verify the facts.
- Six notebook assertions cover totals, rates, filtering and reference checks. Model outputs are left blank until a live run. No real production data or performance claims are included.

## Optional desktop dashboard

Open ShiftBrief.html for a rule-based dashboard using the same sample data. For interactive model generation the desktop version uses server.py and local Ollama with a larger Qwen model. See [Dashboard.md](Dashboard.md) for setup. The two implementations run independently.

Run `python -m unittest` and `node test_ui.cjs` for the desktop tests. They use simulated model responses. This is a learning project for draft reports, unsuitable for operational release decisions.
