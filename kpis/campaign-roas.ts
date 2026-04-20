import { defineKpi } from "./define";

export default defineKpi({
  id: "campaign-roas",
  title: "ROAS par campagne",
  category: "marketing",
  defaultSize: { w: 4, h: 4 },
  widget: "bar-chart",
  compute: (data) => {
    const series = [...data.marketingCampaigns]
      .sort((a, b) => b.roas - a.roas)
      .slice(0, 10)
      .map((c) => ({ label: c.campaign_name, value: c.roas }));
    return {
      primary: {
        value: data.marketingCampaigns.length,
        format: "number",
      },
      series,
    };
  },
});
