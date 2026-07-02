// Thailand Geographic Data
const ThailandData = {
    provinces: [
        {
            id: 1,
            name: "กรุงเทพมหานคร",
            lat: 13.7563,
            lng: 100.5018,
            districts: [
                {
                    id: 1,
                    name: "บางกอก ใหญ่",
                    lat: 13.7563,
                    lng: 100.5018,
                    subdistricts: [
                        { id: 1, name: "บางรัก", lat: 13.7313, lng: 100.5319 },
                        { id: 2, name: "ปทุมวัน", lat: 13.7446, lng: 100.5315 },
                        { id: 3, name: "พระโขนง", lat: 13.7056, lng: 100.5731 }
                    ]
                },
                {
                    id: 2,
                    name: "ดุสิต",
                    lat: 13.8056,
                    lng: 100.5294,
                    subdistricts: [
                        { id: 4, name: "ดุสิต", lat: 13.8056, lng: 100.5294 },
                        { id: 5, name: "ถนนนนั้น", lat: 13.8100, lng: 100.5350 }
                    ]
                }
            ]
        },
        {
            id: 2,
            name: "นนทบุรี",
            lat: 13.8613,
            lng: 100.5167,
            districts: [
                {
                    id: 3,
                    name: "เมืองนนทบุรี",
                    lat: 13.8613,
                    lng: 100.5167,
                    subdistricts: [
                        { id: 6, name: "บางบัวน้อย", lat: 13.8700, lng: 100.5200 },
                        { id: 7, name: "บางแค", lat: 13.8500, lng: 100.5100 }
                    ]
                }
            ]
        },
        {
            id: 3,
            name: "สมุทรปราการ",
            lat: 13.5917,
            lng: 100.8153,
            districts: [
                {
                    id: 4,
                    name: "เมืองสมุทรปราการ",
                    lat: 13.5917,
                    lng: 100.8153,
                    subdistricts: [
                        { id: 8, name: "บางพลี", lat: 13.6100, lng: 100.7900 },
                        { id: 9, name: "บ้านบึง", lat: 13.5700, lng: 100.8400 }
                    ]
                }
            ]
        },
        {
            id: 4,
            name: "สมุทรสาคร",
            lat: 13.3419,
            lng: 100.0089,
            districts: [
                {
                    id: 5,
                    name: "เมืองสมุทรสาคร",
                    lat: 13.3419,
                    lng: 100.0089,
                    subdistricts: [
                        { id: 10, name: "อัมพวา", lat: 13.3100, lng: 100.0700 },
                        { id: 11, name: "บางแพ", lat: 13.3700, lng: 99.9800 }
                    ]
                }
            ]
        },
        {
            id: 5,
            name: "สมุทรสงคราม",
            lat: 12.9947,
            lng: 100.0092,
            districts: [
                {
                    id: 6,
                    name: "เมืองสมุทรสงคราม",
                    lat: 12.9947,
                    lng: 100.0092,
                    subdistricts: [
                        { id: 12, name: "กระสัง", lat: 12.9800, lng: 100.0300 },
                        { id: 13, name: "แหลม", lat: 13.0100, lng: 99.9900 }
                    ]
                }
            ]
        },
        {
            id: 6,
            name: "เชียงใหม่",
            lat: 18.7883,
            lng: 98.9853,
            districts: [
                {
                    id: 7,
                    name: "เมืองเชียงใหม่",
                    lat: 18.7883,
                    lng: 98.9853,
                    subdistricts: [
                        { id: 14, name: "ศรีภูมิ", lat: 18.7900, lng: 98.9900 },
                        { id: 15, name: "ท่าแขม", lat: 18.7850, lng: 98.9800 }
                    ]
                },
                {
                    id: 8,
                    name: "สันทิสุก",
                    lat: 18.5350,
                    lng: 98.9117,
                    subdistricts: [
                        { id: 16, name: "ท่าวังผา", lat: 18.5400, lng: 98.9200 },
                        { id: 17, name: "บ้านเม็ก", lat: 18.5300, lng: 98.9000 }
                    ]
                }
            ]
        },
        {
            id: 7,
            name: "เชียงราย",
            lat: 19.9082,
            lng: 99.8316,
            districts: [
                {
                    id: 9,
                    name: "เมืองเชียงราย",
                    lat: 19.9082,
                    lng: 99.8316,
                    subdistricts: [
                        { id: 18, name: "เวียง", lat: 19.9100, lng: 99.8400 },
                        { id: 19, name: "ในเมือง", lat: 19.9000, lng: 99.8200 }
                    ]
                }
            ]
        },
        {
            id: 8,
            name: "นครสวรรค์",
            lat: 15.7804,
            lng: 99.8931,
            districts: [
                {
                    id: 10,
                    name: "เมืองนครสวรรค์",
                    lat: 15.7804,
                    lng: 99.8931,
                    subdistricts: [
                        { id: 20, name: "บ้านดง", lat: 15.7900, lng: 99.9000 },
                        { id: 21, name: "บ้านก่อ", lat: 15.7700, lng: 99.8800 }
                    ]
                }
            ]
        },
        {
            id: 9,
            name: "ลำปาง",
            lat: 18.3186,
            lng: 99.4968,
            districts: [
                {
                    id: 11,
                    name: "เมืองลำปาง",
                    lat: 18.3186,
                    lng: 99.4968,
                    subdistricts: [
                        { id: 22, name: "วัง", lat: 18.3300, lng: 99.5100 },
                        { id: 23, name: "ใจเมือง", lat: 18.3100, lng: 99.4900 }
                    ]
                }
            ]
        },
        {
            id: 10,
            name: "ลำพูน",
            lat: 18.5744,
            lng: 99.0180,
            districts: [
                {
                    id: 12,
                    name: "เมืองลำพูน",
                    lat: 18.5744,
                    lng: 99.0180,
                    subdistricts: [
                        { id: 24, name: "บ้านดิน", lat: 18.5800, lng: 99.0300 },
                        { id: 25, name: "บ้านสวน", lat: 18.5700, lng: 99.0100 }
                    ]
                }
            ]
        }
    ]
};