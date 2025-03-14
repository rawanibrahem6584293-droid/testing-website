import React, { Component, useState, useCallback } from "react";
//import ReactDataGrid from "react-data-grid";
import ReactDataGrid from "@inovua/reactdatagrid-community";
import { Toolbar, Data } from "react-data-grid-addons";
import { connect } from "react-redux";
import "@inovua/reactdatagrid-community/index.css";
import CheckBox from "@inovua/reactdatagrid-community/packages/CheckBox";
import { Form } from "antd";
//const defaultColumnProperties = {
//  filterable: true,
//  editable: true,
//};
const columns = [
  {
    //key: "title",
    name: "id",
    header: "id",
    maxWidth: 10,
    defaultFlex: 1,
    defaultVisible: false,
  },
  {
    //key: "title",
    name: "title",
    header: "title",
    maxWidth: 100,
    defaultFlex: 1,
  },
  {
    //key: "question_description",
    header: "question_description",
    name: "question_description",
    defaultFlex: 2,
  },
  {
    //key: "answer_explanation",
    header: "answer_explanation",
    name: "answer_explanation",
    defaultFlex: 3,
  },
]; //.map((c) => ({ ...c, ...defaultColumnProperties }));

function getRows(rows, filters) {
  const selectors = Data.Selectors;
  return selectors.getRows({ rows, filters });
}

const gridStyle = { minHeight: 550 };
class DataGrid extends Component {
  //export default function DataGrid(props) {
  constructor(props) {
    super(props);

    this.state = {
      rows: this.props.trainer.QuestionTableData,
      isLoaded: false,
      filters: {},
      setFilters: {},
      columns: [],
      selectedrows: [],
      selectedIndexes: [],
      checkboxColumn: true,
    };
  }

  rowGetter(i) {
    return this.state.rows[i];
  }
  onGridRowsUpdated = ({ fromRow, toRow, updated }) => {
    this.setState((state) => {
      const rows = state.rows.slice();
      for (let i = fromRow; i <= toRow; i++) {
        rows[i] = { ...rows[i], ...updated };
      }
      return { rows };
    });
  };
  onRowsSelected = (rowss) => {
    this.setState((state) => {
      //const rows = state.rows.slice();
      let rows = this.state.rows;
      this.state.selectedrows.push(rowss[0].row);
      rows[rowss[0].rowIdx].isSelected = true;
      //rows[rowss[0].rowIdx].answer_explanation = "XXXX";
      this.setState({ rows: rows });
      this.setState({
        selectedIndexes: this.state.selectedIndexes.concat(
          rowss.map((r) => r.rowIdx)
        ),
      });
      //this.
      // debugger;

      return { rows: rows };
    });
  };

  onRowsDeselected = (rowss) => {
    this.setState((state) => {
      //const rows = state.rows.slice();
      let rows = this.state.rows;
      // this.state.selectedrows.push(rowss[0].row);
      rows[rowss[0].rowIdx].isSelected = false;
      //rows[rowss[0].rowIdx].answer_explanation = "XXXX";
      this.setState({ rows: rows });
      //this.
      // debugger;
      let rowIndexes = rows.map((r) => r.rowIdx);
      this.setState({
        selectedIndexes: this.state.selectedIndexes.filter(
          (i) => rowIndexes.indexOf(i) === -1
        ),
      });
      return { rows: rows };
    });
  };
  handleFilterChange(filter) {
    let newFilters = Object.assign({}, this.props.filters);

    if (filter.filterTerm) {
      newFilters[filter.column.key] = filter;
    } else {
      delete newFilters[filter.column.key];
    }
    this.setState({ filters: newFilters });
  }
  setCheckboxColumn(index) {
    this.setState({
      checkboxColumn: index,
    });
  }
  render() {
    // const [filters, setFilters] = useState({});
    const filteredRows = getRows(this.state.rows, this.state.filters);

    return (
      <Form.Item label="Brief Description">
        <div style={{ marginBottom: 20 }}>
          <CheckBox
            checked={this.state.checkboxColumn}
            onChange={this.setCheckboxColumn}
          >
            checkboxColumn
          </CheckBox>
        </div>
        <ReactDataGrid
          idProperty="id"
          //enableColumnAutosize={true}
          columns={columns}
          checkboxColumn={true}
          //onSelectionChange={this.onSelectionChange}
          //rowGetter={(i) => filteredRows[i]}
          //rowsCount={filteredRows.length}
          pagination
          dataSource={this.props.trainer.QuestionTableData}
          //minHeight={500}
          style={gridStyle}
          //enableRowSelect
          //toolbar={<Toolbar enableFilter={true} />}
          //onAddFilter={(filter) =>
          //  this.setState({ setFilters: this.handleFilterChange(filter) })
          //}
          //onClearFilters={() => this.setState({ setFilter: {} })}
          //rowSelection={{
          //  showCheckbox: true,
          //  enableShiftSelect: true,
          //  onRowsSelected: this.onRowsSelected,
          //  onRowsDeselected: this.onRowsDeselected,
          //  selectBy: {
          //    isSelectedKey: "isSelected",
          // indexes: [1, 3, 4], // Getting this array from redux store in real code
          //  },
          //}
          //}
        />
      </Form.Item>
    );
  }
}
const mapStateToProps = (state) => ({
  trainer: state.trainer,
});
export default connect(mapStateToProps, {})(DataGrid);
//export default ;
