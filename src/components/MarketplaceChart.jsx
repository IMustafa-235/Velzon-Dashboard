import React from "react";
import ReactApexChart from "react-apexcharts";

const ApexChart = () => {
  const options = {
    chart: {
      type: "line",
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
      fontFamily: "Poppins, sans-serif",
    },

    stroke: {
      curve: "smooth",
      width: 4,
    },

    markers: {
      size: 0,
    },

    dataLabels: {
      enabled: false,
    },

    grid: {
      borderColor: "#eef1f5",
    },
    xaxis: {
        categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
        labels: {
          style: {
            colors: "#878a99",
            fontFamily: "Poppins, sans-serif",
            fontSize: "11px", // pehle 13px tha
            fontWeight: 400,
          },
        },
      },

    yaxis: {
        min: 0,
        max: 150,
        tickAmount: 3,
        labels: {
          style: {
            colors: "#878a99",
            fontFamily: "Poppins, sans-serif",
            fontSize: "11px", // pehle 13px tha
            fontWeight: 400,
          },
        },
      },

    legend: {
      position: "bottom",
      horizontalAlign: "center",
      fontFamily: "Poppins, sans-serif",
      fontSize: "12px",
      labels: {
        colors: "#878a99",
      },
      markers: {
        width: 10,
        height: 10,
        radius: 12,
      },
    },

    tooltip: {
      theme: "light",
    },

    colors: [
      "#59679C", // Artwork
      "#2EC4B6", // Auction
      "#E8EBF0", // Creators
    ],
  };

  const series = [
    {
      name: "Artwork",
      data: [10, 40, 35, 50, 49, 62, 70, 92, 148],
    },
    {
      name: "Auction",
      data: [40, 120, 85, 45, 30, 75, 35, 34, 78],
    },
    {
      name: "Creators",
      data: [95, 35, 20, 130, 65, 20, 43, 45, 30],
    },
  ];

  return (
    <ReactApexChart
      options={options}
      series={series}
      type="line"
      height={300}
    />
  );
};

export default ApexChart;