import React from "react";
import ReactApexChart from "react-apexcharts";

const MiniChart = ({ailkjav, aoiautkv}) => {
  const options = {
    chart: {
      type: "area",
      sparkline: {
        enabled: true, 
      },
      toolbar: {
        show: false,
      },
    },

    stroke: {
      curve: "smooth",
      width: 2,
    },

    colors: [ailkjav === "plus"? "#0ab39c" : "#f06548"],

    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.80,
        opacityTo: 0,
        stops: [0, 100],
      },
    },

    tooltip: {
      enabled: false,
    },

    grid: {
      show: false,
    },

    dataLabels: {
      enabled: false,
    },

    xaxis: {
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

    yaxis: {
      show: false,
    },
  };

  const series = [
    {
      data:aoiautkv
    },
  ];

  return (
    <ReactApexChart
      options={options}
      series={series}
      type="area"
      height={70}
      width={140}
    />
  );
};

export default MiniChart;