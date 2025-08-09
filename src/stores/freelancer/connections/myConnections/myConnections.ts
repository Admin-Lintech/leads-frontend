import { createSlice } from "@reduxjs/toolkit";
import dayjs from "dayjs";
import { fetchConnectionsState, fetchConnectionStats } from "./myConnectionsActions";

export interface MyConnectionsState {
  stats: {
    week: {
      [key: string]: number;
    };
    year: {
      [key: string]: number;
    };
    all: {
      [key: string]: number;
    };
  };
  connections: {
    currentConnections: number;
    lastMonthUsedConnections: number;
    lastMonthPurchasedConnections: number;
  };
}

const myConnections = createSlice({
  name: "myConnections",
  initialState: () => {
    const week: MyConnectionsState["stats"]["week"] = {};
    const year: MyConnectionsState["stats"]["year"] = {};
    const all: MyConnectionsState["stats"]["all"] = {};

    const now = dayjs();

    const beginOfWeek = now.startOf("week");

    for (let i = 0; i < 7; i++) {
      const day = beginOfWeek.add(i, "day").format("YYYY-MM-DD");
      week[day] = 0;
    }

    const beginOfYear = now.startOf("year");

    for (let i = 0; i < 12; i++) {
      const month = beginOfYear.add(i, "month").format("YYYY-MM");
      year[month] = 0;
    }

    all[now.year()] = 0;

    return {
      connections: {
        currentConnections: 0,
        lastMonthUsedConnections: 0,
        lastMonthPurchasedConnections: 0,
      },
      stats: {
        week,
        year,
        all,
      },
    };
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchConnectionStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      })
      .addCase(fetchConnectionsState.fulfilled, (state, action) => {
        state.connections = action.payload;
      });
  },
});

export const {} = myConnections.actions;
export default myConnections.reducer;
