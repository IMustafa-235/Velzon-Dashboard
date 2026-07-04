import React from "react";
import ReactApexChart from "react-apexcharts";

const ApexChart = () => {
  const options = {
    chart: {
      type: "line",
      height: 420,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
      fontFamily: "Poppins, sans-serif",
    },

    colors: ["#2EB6A5", "#4FA3DA", "#5C6C9E"],

    stroke: {
      curve: "straight",
      width: [4, 4, 4],
      dashArray: [0, 8, 5],
      lineCap: "butt",
    },

    dataLabels: {
      enabled: false,
    },

    markers: {
      size: 0,
      hover: {
        size: 0,
      },
    },

    grid: {
      borderColor: "#e8edf3",
      strokeDashArray: 0,
      padding: {
        left: 10,
        right: 10,
      },
    },

    xaxis: {
      categories: [
        "01 Jan",
        "02 Jan",
        "03 Jan",
        "04 Jan",
        "05 Jan",
        "06 Jan",
        "07 Jan",
        "08 Jan",
        "09 Jan",
        "10 Jan",
        "11 Jan",
        "12 Jan",
      ],

      axisBorder: {
        show: false,
      },

      axisTicks: {
        show: false,
      },

      labels: {
        style: {
          colors: "#7b8198",
          fontSize: "12px",
          fontWeight: 400,
        },
      },
    },

    yaxis: {
      min: 0,
      max: 100,
      tickAmount: 5,

      labels: {
        style: {
          colors: "#7b8198",
          fontSize: "11px",
          fontWeight: 400,
        },
      },
    },

    legend: {
      position: "bottom",
      horizontalAlign: "center",

      fontSize: "13px",

      labels: {
        colors: "#7b8198",
      },

      markers: {
        width: 12,
        height: 12,
        radius: 12,
      },

      itemMargin: {
        horizontal: 15,
      },
    },

    tooltip: {
      theme: "light",
    },
  };

  const series = [
    {
      name: "New Application",
      data: [88, 55, 74, 98, 71, 38, 63, 46, 84, 58, 46, 49],
    },
    {
      name: "Interview",
      data: [45, 52, 38, 24, 33, 26, 21, 20, 6, 8, 15, 10],
    },
    {
      name: "Hired",
      data: [36, 42, 60, 41, 13, 18, 30, 37, 36, 51, 32, 35],
    },
  ];

  return (
    <ReactApexChart
      options={options}
      series={series}
      type="line"
      height={350}
    />
  );
};

export default ApexChart;
