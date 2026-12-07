import React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

const Table = ({
  columns = [],
  data = [],
  className = "",
  theme = "light",
  emptyMessage = "No data available",
  rowClassName = "",
  headerClassName = "",
  cellPadding = "p-2 sm:p-3 md:p-4",
  rowKey = "id",
  onRowClick,
  striped = false,
  sortKey,
  sortOrder,
  onSort,
}) => {
  const isDark = theme === "dark";

  const getAlignmentClass = (align) => {
    switch (align) {
      case "right":
        return "text-right";
      case "center":
        return "text-center";
      default:
        return "text-left";
    }
  };

  const getFlexAlignClass = (align) => {
    switch (align) {
      case "right":
        return "justify-end";
      case "center":
        return "justify-center";
      default:
        return "justify-start";
    }
  };

  const getLabelAlignClass = (align) => {
    switch (align) {
      case "right":
        return "text-right sm:text-left";
      case "center":
        return "text-center sm:text-left";
      default:
        return "text-left";
    }
  };

  const stripedRowCls = striped
    ? isDark
      ? "even:bg-white/5"
      : "even:bg-zinc-950/5"
    : "";

  return (
    <div className={className}>
      <div className="overflow-x-auto hidden md:block">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr
              className={`sticky top-0 backdrop-blur-md ${
                isDark
                  ? "text-zinc-400 border-b border-white/10 bg-white/5"
                  : "text-zinc-500 border-b border-zinc-900/10 bg-white/50"
              } ${headerClassName}`}
            >
              {columns.map((column, colIndex) => {
                const isSortable = Boolean(column.sortable && onSort);
                const isSorted = isSortable && sortKey === column.key;
                return (
                  <th
                    key={`${column.key}-${colIndex}`}
                    className={`${cellPadding} text-xs font-medium whitespace-nowrap ${getAlignmentClass(
                      column.align
                    )} ${column.className || ""}`}
                  >
                    {isSortable ? (
                      <button
                        type="button"
                        onClick={() => onSort(column.key)}
                        className={`inline-flex items-center gap-1.5 w-full cursor-pointer transition-colors hover:text-zinc-900 dark:hover:text-zinc-100 ${getFlexAlignClass(
                          column.align
                        )}`}
                      >
                        <span>{column.title}</span>
                        {isSorted ? (
                          sortOrder === "asc" ? (
                            <ArrowUp size={12} strokeWidth={1.75} className="text-primary shrink-0" />
                          ) : (
                            <ArrowDown size={12} strokeWidth={1.75} className="text-primary shrink-0" />
                          )
                        ) : (
                          <ArrowUpDown size={12} strokeWidth={1.5} className="opacity-50 shrink-0" />
                        )}
                      </button>
                    ) : (
                      column.title
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody
            className={`divide-y ${
              isDark ? "divide-white/10 text-zinc-300" : "divide-zinc-950/10 text-zinc-700"
            }`}
          >
            {data.length > 0 ? (
              data.map((row, rowIndex) => (
                <tr
                  key={row[rowKey] ? `${row[rowKey]}-${rowIndex}` : rowIndex}
                  onClick={() => onRowClick?.(row)}
                  className={`transition-colors duration-150 ${stripedRowCls} ${rowClassName} ${
                    onRowClick ? "cursor-pointer" : ""
                  }`}
                >
                  {columns.map((column, colIndex) => (
                    <td
                      key={`${column.key}-${colIndex}`}
                      className={`${cellPadding} ${getAlignmentClass(column.align)} ${
                        column.className || ""
                      }`}
                    >
                      {column.render
                        ? column.render(row[column.key], row, rowIndex)
                        : row[column.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className={`${cellPadding} text-center text-zinc-500 dark:text-zinc-400`}
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="md:hidden px-4 py-4 grid gap-3">
        {data.length > 0 ? (
          data.map((row, rowIndex) => (
            <div
              key={row[rowKey] ? `${row[rowKey]}-${rowIndex}` : rowIndex}
              onClick={() => onRowClick?.(row)}
              className={`rounded-xl border backdrop-blur-xl p-4 space-y-2 ${
                isDark
                  ? "bg-white/5 border-white/10 text-zinc-300"
                  : "bg-white/60 border-white/80 text-zinc-700 shadow-xs"
              } ${rowClassName} ${onRowClick ? "cursor-pointer" : ""}`}
            >
              {columns.map((column, colIndex) => (
                <div key={`${column.key}-${colIndex}`} className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {column.title}
                  </span>
                  <span className={`${getLabelAlignClass(column.align)} font-medium`}>
                    {column.render
                      ? column.render(row[column.key], row, rowIndex)
                      : row[column.key]}
                  </span>
                </div>
              ))}
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-zinc-500 dark:text-zinc-400">
            {emptyMessage}
          </div>
        )}
      </div>
    </div>
  );
};

export default Table;
