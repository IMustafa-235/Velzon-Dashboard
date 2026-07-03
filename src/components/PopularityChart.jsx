import React from "react";
import Chart from "react-apexcharts";

const PopularityChart = () => {
  const options = {
    chart: {
      type: "line",
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
      background: "transparent",
    },

    colors: ["#0ab39c", "#F6B64D"],

    stroke: {
      curve: "straight",
      width: 4,
    },

    legend: {
      show: false,
    },

    grid: {
      show: true,
      borderColor: "#EEF1F7",
      strokeDashArray: 0,

      xaxis: {
        lines: {
          show: false,
        },
      },

      yaxis: {
        lines: {
          show: true,
        },
      },

      padding: {
        top: 2,
        left: 0,
        right: 0,
        bottom: 0,
      },
    },

    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
      ],

      axisBorder: {
        show: true,
        color: "#E8EBF3",
      },

      axisTicks: {
        show: true,
        color: "#E8EBF3",
      },

      labels: {
        style: {
          colors: "#7A809A",
          fontSize: "12px",
          fontFamily: "Poppins, sans-serif",
          fontWeight: 400,
        },
      },
    },

    yaxis: {
      min: 0,
      max: 100,
      tickAmount: 4,

      labels: {
        show: false,
      },

      axisBorder: {
        show: false,
      },

      axisTicks: {
        show: false,
      },
    },

    dataLabels: {
      enabled: false,
    },

    tooltip: {
      enabled: false,
    },
  };

  const series = [
    {
      name: "Like",
      data: [null, null, null, null, null, null, null, null],
    },
    {
      name: "Share",
      data: [null, null, null, null, null, null, null, null],
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3
          style={{
            fontSize: "16px",
            fontWeight: 500,
            fontFamily: "Poppins, sans-serif",
          }}
        >
          Popularity
        </h3>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              fontSize: "13px",
              color: "#7A809A",
              fontWeight: 400,
            }}
          >
            <span
              style={{
                width: "12px",
                height: "11px",
                background: "#0ab39c",
                display: "inline-block",
              }}
            />
            Like
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              fontSize: "13px",
              color: "#7A809A",
              fontWeight: 400,
            }}
          >
            <span
              style={{
                width: "12px",
                height: "11px",
                background: "#F6B64D",
                display: "inline-block",
              }}
            />
            Share
          </div>
        </div>
      </div>

      <Chart
        options={options}
        series={series}
        type="line"
        height={220}
      />
    </div>
  );
};

export default PopularityChart;