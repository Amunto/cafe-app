"use client"

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

import { Bar } from 'react-chartjs-2';
import { useState, useEffect } from 'react';
// เปลี่ยน API เป็น sumSalesByStatus จาก menu_api
import { sumSalesByStatus } from '@/app/api/menu_api';

export default function SumSalesByStatusChart(){
     ChartJS.register(
        CategoryScale,
        LinearScale,
        BarElement,
        Title,
        Tooltip,
        Legend,
    );

    const [chartData, setChartData] = useState({
        labels: [],
        datasets: []
    });
    const [isStoreLoaded, setIsStoreLoaded] = useState(false);

     const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'ยอดขายรวมแบ่งตามสถานะ (Sum Sales By Status)', // ปรับ Title ให้ตรงระบบ
            },
        },
    };

    useEffect(() => {
        async function fetchData() {
            const response = await sumSalesByStatus();

            var labels = [];
            var data = [];

            // เปลี่ยนฟิลด์ให้ตรงกับ SQL ระบบ Cafe: sell_status_name และ total
            response.data.forEach(element => {
                labels.push(element.sell_status_name);
                data.push(element.total); 
            });

            console.log(labels);

            setChartData({
                labels,
                datasets: [
                    {
                        label: 'ยอดรวม (บาท)',
                        data: data,
                        backgroundColor: 'rgba(54, 162, 235, 0.5)', // เปลี่ยนสีฟ้าเพื่อให้เข้ากับระบบ Cafe
                    }
                ],
            });

            setIsStoreLoaded(true);
        }

        fetchData();
    }, []);

    if (!isStoreLoaded) {
        return (<>Loading</>);
    }

    return (
        <div className="container-md m-auto w-75">
            <Bar options={options} data={chartData} />
        </div>
    );
}