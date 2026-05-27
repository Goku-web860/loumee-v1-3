# Loumee.V1.3

By Nemesis Technology and Innovation.

Loumee.V1.3 is a farmer advisory web app for Manipur-focused vegetable planning, plant disease triage, climate advisory, government scheme guidance, multilingual UI, and browser voice commands.

## Run

```powershell
npm.cmd install
npm.cmd run dev
```

Open `http://127.0.0.1:5173`.

## No Fake Data Policy

The app does not claim a lab-confirmed plant disease diagnosis. The disease screen uses transparent symptom rules from the local database in `src/data.js`. Photo upload is for farmer review only unless a real trained model is added.

For a true image detector, add an audited TensorFlow.js or ONNX model trained on a documented dataset, such as PlantVillage plus local Manipur field images validated by agriculture experts. Without that model file, Loumee will not invent a computer-vision result.

## Included Modules

- Disease triage: rule-based matching for common vegetable symptoms.
- Climate advisory: district/zone season logic plus optional live Open-Meteo weather.
- Crop calendar: Manipur hill/valley vegetable suitability data.
- Government schemes: MIDH, PMKSY, PMFBY, seed distribution, orchard support with where/how guidance.
- Languages: English, Meiteilon/Manipuri Bengali script, Meitei Mayek display, Bengali.
- Voice commands: Web Speech API commands for navigation and common crop selection. Browser support for `mni-IN` depends on Chrome/Edge speech engine availability.
- Source ledger: every major local fact has a visible source link in the app.

## Important Limits

- This is not a substitute for KVK, agriculture department, or plant pathology lab diagnosis.
- Scheme benefits change by notification, budget, district allocation, and farmer eligibility. Farmers should verify at their district office before spending money.
- Voice recognition for Meitei Mayek/Manipuri is exposed as an app option, but actual recognition quality depends on the browser and operating system speech engine.
