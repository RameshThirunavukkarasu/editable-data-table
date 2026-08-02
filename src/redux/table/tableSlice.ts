import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { generateMockData } from "../../data/mockData";
import type { Employee } from "../../types/table";

interface TableState {
  tableData: Employee[];
}

const initialState: TableState = {
  tableData: generateMockData(10000),
};

const tableSlice = createSlice({
  name: "table",

  initialState,

  reducers: {
    setTableData(
      state,
      action: PayloadAction<Employee[]>
    ) {
      state.tableData = action.payload;
    },

    resetTable(state) {
      state.tableData = generateMockData(10000);
    },
  },
});

export const {
  setTableData,
  resetTable,
} = tableSlice.actions;

export default tableSlice.reducer;