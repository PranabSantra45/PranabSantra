export function initInteractiveTerminal() {
    const termInput = document.getElementById('terminal-input');
    const outputTarget = document.getElementById('terminal-output-target');
    const terminalBody = document.getElementById('terminal-console');

    if (!termInput || !outputTarget) return;

    // Command listener
    termInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const rawCommand = termInput.value;
            const command = rawCommand.trim().toLowerCase();
            termInput.value = '';

            // Print Echo Command
            appendOutput(`&gt; ${rawCommand}`, 'echo-command');

            // Handle script router
            handleTerminalCommand(command);

            // Auto scroll down
            terminalBody.scrollTop = terminalBody.scrollHeight;
        }
    });

    function appendOutput(text, type = '') {
        const line = document.createElement('div');
        line.className = `output-line ${type}`;
        line.innerHTML = text;
        outputTarget.appendChild(line);
    }

    function handleTerminalCommand(cmd) {
        if (!cmd) return;

        const parts = cmd.split(' ');
        const primaryCmd = parts[0];

        switch(primaryCmd) {
            case 'help':
                appendOutput('Available Diagnostic Commands:', 'system-alert');
                appendOutput('  <span class="text-muted">about</span>             Print academic and technical background metrics.');
                appendOutput('  <span class="text-muted">projects</span>          List primary production and research software projects.');
                appendOutput('  <span class="text-muted">idguard</span>           Query IDGuard AI screening prototype specs.');
                appendOutput('  <span class="text-muted">qfund</span>             Inspect Q-FundTrack multi-tenant backend architecture.');
                appendOutput('  <span class="text-muted">diagnose</span>          Verify structural directory modules status.');
                appendOutput('  <span class="text-muted">run ml-predict</span>     Simulate EV charging behavior prediction models.');
                appendOutput('  <span class="text-muted">quantum-telemetry</span> Measure wavefunction values & coherence matrices.');
                appendOutput('  <span class="text-muted">clear</span>             Clear console terminal.');
                break;

            case 'clear':
                outputTarget.innerHTML = '';
                break;

            case 'about':
                appendOutput('NODE REPORT // PRANAB SANTRA', 'system-alert');
                appendOutput('Status: B.E. Computer Science & Engineering Undergraduate (2024-2028)');
                appendOutput('Institution: Sathyabama Institute of Science and Technology, Chennai');
                appendOutput('Academic Rating: CGPA 9.05 / 10');
                appendOutput('Domain Focus: Software Engineering, Python Backend, Applied AI/ML, Cloud Infrastructure');
                appendOutput('Affiliations: Technical & Digital System Lead at DHI-e Foundation');
                break;

            case 'projects':
                appendOutput('SYSTEM REPOSITORIES // FEATURED ARCHITECTURES', 'system-alert');
                appendOutput('  [01] IDGuard AI: AI Document & Identity Screening Prototype (SIH 2026, PS 26188)');
                appendOutput('  [02] Q-FundTrack: Django Multi-Org Campaign & Donation Management (AWS Deployed)');
                appendOutput('  [03] Smart FileFlow: Automated Multi-Threaded File Intelligence');
                appendOutput('  [04] Smart Live Transport: Real-Time Transit Tracking & Simulation');
                appendOutput('Type "idguard" or "qfund" for detailed subsystem audits.', 'text-muted');
                break;

            case 'idguard':
                appendOutput('SYSTEM AUDIT // IDGUARD AI [ACADEMIC PROTOTYPE]', 'system-alert');
                appendOutput('Context: Smart India Hackathon 2026 | PS: 26188 | Ministry of Home Affairs / SSB');
                appendOutput('Pipeline: EasyOCR/PaddleOCR + OpenCV Edge/ELA + DeepFace Verification');
                appendOutput('Status: Functional Prototype (Academic proof-of-concept, not an official govt system)');
                appendOutput('Documentation: projects/idguard-ai.html', 'text-muted');
                break;

            case 'qfund':
                appendOutput('SYSTEM AUDIT // Q-FUNDTRACK [DONATION PLATFORM]', 'system-alert');
                appendOutput('Framework: Django 5.x + PostgreSQL/SQLite + Bootstrap 5');
                appendOutput('Architecture: Multi-Organization Isolation + RBAC (SuperAdmin, OrgAdmin, CampaignMgr)');
                appendOutput('Infrastructure: AWS EC2 (Ubuntu 24.04, Nginx Reverse Proxy, Gunicorn Daemon)');
                appendOutput('Documentation: projects/q-fundtrack.html', 'text-muted');
                break;

            case 'diagnose':
                appendOutput('Running diagnostic audit on directory nodes...', 'text-muted');
                setTimeout(() => {
                    appendOutput('[OK] Systems variables: NOMINAL');
                    appendOutput('[OK] Core languages config: (Python, JS, C, Java)');
                    appendOutput('[OK] DB connection: (Firebase Firestore) - SECURE');
                    appendOutput('[OK] Academic records: Sathyabama CSE directory indexed');
                    appendOutput('ALL SYSTEMS GO.', 'system-alert');
                    terminalBody.scrollTop = terminalBody.scrollHeight;
                }, 500);
                break;

            case 'run':
                if (parts[1] === 'ml-predict') {
                    appendOutput('Initializing Regression Predictor over EV Charging logs...', 'text-muted');
                    setTimeout(() => {
                        appendOutput('Loading dataset (12.5k rows, EV-charge-log.csv)...');
                        appendOutput('Feature Extraction: Charge duration vs Temperature coefficients.');
                        appendOutput('Running Regression algorithm iteration calculations...');
                        appendOutput('ASCII Curve Approximation:');
                        appendOutput(' 10 kW |     .-----.');
                        appendOutput('  5 kW |   ./       \\.');
                        appendOutput('  0 kW | _/           \\___');
                        appendOutput('       +--------------------');
                        appendOutput('         0h   2h   4h   6h  ');
                        appendOutput('Evaluation metrics: R² = 0.942, MAE = 0.32 kWh', 'system-alert');
                        terminalBody.scrollTop = terminalBody.scrollHeight;
                    }, 600);
                } else {
                    appendOutput('// ERROR: Command usage: "run ml-predict"', 'error-alert');
                }
                break;

            case 'quantum-telemetry':
                appendOutput('Querying local simulated Quantum Coherence vectors...', 'text-muted');
                setTimeout(() => {
                    const qubitCount = 3;
                    const alpha = (Math.random() * 0.7).toFixed(4);
                    const beta = Math.sqrt(1 - alpha*alpha).toFixed(4);
                    appendOutput(`Qubits measured: ${qubitCount}`);
                    appendOutput(`Psi State: |Ψ⟩ = ${alpha}|001⟩ + ${beta}|110⟩`);
                    appendOutput(`Decoherence rate: τ = 84.6 ns [THRESHOLD: NORMAL]`);
                    appendOutput('Fidelity: F = 0.9984 (Theoretical limit alignment)', 'system-alert');
                    terminalBody.scrollTop = terminalBody.scrollHeight;
                }, 500);
                break;

            default:
                appendOutput(`// ERROR: Unknown syntax "${cmd}". Type "help" for diagnostics.`, 'error-alert');
        }
    }
}
