import type { KpiDefinition } from "./types";

// ⭐ Ajoutez votre KPI ici en 2 lignes :
//   1. import mineKpi from "./mine";
//   2. L'ajouter dans kpiRegistry ci-dessous.

import revenueTotal from "./revenue-total";
import aov from "./aov";
import ordersCount from "./orders-count";
import revenueEvolution from "./revenue-evolution";
import topProducts from "./top-products";
import returnRate from "./return-rate";
import customerTypeSplit from "./customer-type-split";
import customerMap from "./customer-map";
import campaignRoas from "./campaign-roas";
import webTraffic from "./web-traffic";
import channelDonut from "./channel-donut";
import topCategoriesBar from "./top-categories-bar";
import bestMonth from "./best-month";
import b2cB2bRatio from "./b2c-b2b-ratio";
import yoyGrowth from "./yoy-growth";
import newCustomers from "./new-customers";
import recurringCustomers from "./recurring-customers";
import loyaltyRate from "./loyalty-rate";
import webSessions from "./web-sessions";
import webConversions from "./web-conversions";
import conversionRate from "./conversion-rate";
import trafficSources from "./traffic-sources";

export const kpiRegistry: Record<string, KpiDefinition> = {
  [revenueTotal.id]: revenueTotal,
  [aov.id]: aov,
  [ordersCount.id]: ordersCount,
  [revenueEvolution.id]: revenueEvolution,
  [topProducts.id]: topProducts,
  [returnRate.id]: returnRate,
  [customerTypeSplit.id]: customerTypeSplit,
  [customerMap.id]: customerMap,
  [campaignRoas.id]: campaignRoas,
  [webTraffic.id]: webTraffic,
  [channelDonut.id]: channelDonut,
  [topCategoriesBar.id]: topCategoriesBar,
  [bestMonth.id]: bestMonth,
  [b2cB2bRatio.id]: b2cB2bRatio,
  [yoyGrowth.id]: yoyGrowth,
  [newCustomers.id]: newCustomers,
  [recurringCustomers.id]: recurringCustomers,
  [loyaltyRate.id]: loyaltyRate,
  [webSessions.id]: webSessions,
  [webConversions.id]: webConversions,
  [conversionRate.id]: conversionRate,
  [trafficSources.id]: trafficSources,
};

export const kpiList = (): KpiDefinition[] => Object.values(kpiRegistry);
