# FinBank — proposed review prototype

**Status:** New AI-assisted replacement concept, not a restoration of the missing application. This separate prototype is provided in `proposed/`; the original application entry point and source files are preserved unchanged.

## Source finding
Original index.html references missing /src/main.ts and /src/style.css; history has only initial README and upload commit. Source commit: `055db74`.

## Proposed scope
A newly proposed local browser-only banking simulation. Demonstrates synthetic account balances, positive integer deposits/withdrawals, insufficient funds validation, transaction history and reset.

## Run locally
Open `proposed/index.html` in a browser, or run `python -m http.server 8000 --directory proposed` from this review folder and open http://localhost:8000. No account, API key, or package installation needed.

## Verification
- PASS — initial total 49,500
- PASS — deposit 500 updates total and history
- PASS — oversize withdrawal rejected
- PASS — withdrawal updates balance and history
- PASS — reset clears history and restores balance
- PASS — no uncaught browser errors

## Limitations
No authentication, persistent ledger, real bank integration, real money, account management, payment processing, or backend. Reload resets demo. The screenshot is a real Chromium capture of the proposed local prototype and uses synthetic data only.

## Demonstration

![Actual browser screenshot (fictional demo data)](media/demo.png)

[Watch the 30-second UI and JavaScript code walkthrough](media/Tufail_FinBank_30s_Proposed_Walkthrough.mp4) ([download the MP4](media/Tufail_FinBank_30s_Proposed_Walkthrough.mp4?raw=true)).

The walkthrough shows the actual proposed app and code, not restored original code. This educational simulation is not deployed or connected to any real service.
