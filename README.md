# WattWise — Professional Home Electricity Estimator

## What this project does
A responsive, professional dashboard for estimating household electricity consumption using realistic everyday appliance inputs:
- AC units and hours/day
- Fans and hours/day
- LED lights and hours/day
- Refrigerator count and estimated kWh/day
- TV/computer count and hours/day
- Other appliances' daily energy estimate
- Household size
- Electricity tariff (₹/kWh)

Outputs:
- Daily estimated kWh
- Monthly estimated kWh (30-day projection)
- Approximate bill
- Potential savings at a 10% usage reduction
- Per-person daily consumption
- Appliance-wise breakdown and a practical energy tip

## Estimation method
Appliance estimates use:
`Energy (kWh) = Power (watts) × Hours × Number of appliances ÷ 1000`

Refrigerator uses a user-editable daily kWh estimate because it cycles on and off. “Other appliances” is a user-entered estimate for devices such as washing machine, microwave, water heater, iron, etc.

This version prioritizes transparent daily-life calculations so users can understand where each result comes from. It is a useful ML coursework demo, but the core appliance calculator is not a trained model. For a defensible ML component, add a clearly separated regression model trained on a real or documented synthetic household dataset and compare its predictions with this transparent calculation.

## Deploy on Netlify
1. Download and unzip the folder.
2. In Netlify, select **Add new site → Deploy manually**.
3. Drag the extracted `WattWise` folder or the three website files into the deploy area.
4. No build command, server, or environment variables required.

All calculations happen locally in the browser. No personal data is collected or sent.
