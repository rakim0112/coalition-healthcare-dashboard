# Coalition Technologies Front End Development Challenge

## Project
This submission recreates the supplied Tech.Care Adobe XD healthcare dashboard and displays API information for **Jessica Taylor only**, as directed in the challenge instructions.

## Included source files
- `index.html`
- `css/styles.css`
- `js/app.js`

All source files are included and unminified.

## Features
- GET request to the Coalition Technologies Patient Data API
- Basic Authentication using the assessment credentials
- Jessica Taylor patient profile
- Six-month systolic and diastolic blood-pressure chart using Chart.js
- Diagnosis history
- Latest respiratory rate, temperature, and heart rate
- Diagnostic list
- Lab results
- Responsive desktop, tablet, and mobile layouts
- Semantic HTML and keyboard-accessible controls
- API and Chart.js error messages

## Run on Windows without Python

### Recommended: VS Code Live Server
1. Extract the ZIP.
2. Open the extracted folder in Visual Studio Code.
3. Install the **Live Server** extension by Ritwick Dey.
4. Right-click `index.html`.
5. Select **Open with Live Server**.

### Node.js option
Open PowerShell inside the extracted project folder and run:

```powershell
npx serve .
```

If prompted to install `serve`, enter `Y`.

## API
- URL: `https://fedskillstest.coalitiontechnologies.workers.dev`
- Method: `GET`
- Authentication: Basic Auth
- Username: `coalition`
- Password: `skills-test`

The credentials are included in the browser source only because they were explicitly supplied for this public assessment. Production API secrets should be kept server-side.
