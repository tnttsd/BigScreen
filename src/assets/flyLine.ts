interface ScatterStyle {
  color: string;
  duration: number;
  delay: number;
  repeat: number;
  onComplete?: (params: unknown) => void;
}

interface PathStyle {
  color: string;
  show: boolean;
}

interface FlyLineStyle {
  color: string;
  duration: number;
  delay: number;
  repeat: number;
}

interface FlyLineItem {
  from: {
    id: number;
    lon: number;
    lat: number;
    style: ScatterStyle;
  };
  to: {
    id: number;
    lon: number;
    lat: number;
    style: ScatterStyle;
  };
  style: {
    pathStyle: PathStyle;
    flyLineStyle: FlyLineStyle;
  };
}

const scatterStyle: ScatterStyle = {
  color: "#cd79ff",
  duration: 2000, // 一个完成动画所需时间(单位毫秒)，值越小动画速度越快
  delay: 0, //延迟执行时间默认
  repeat: Infinity, //循环次数 无限循环
  onComplete: (params: unknown) => {
    //当repeat循环次数用尽之后的回调 当repeat为无限循环 则永不触发
    //do something
    console.log(params)
  },
};
const scatterStyleNormal: ScatterStyle = {
  color: "rgb(255, 168, 50)",
  duration: 2000, // 一个完成动画所需时间(单位毫秒)，值越小动画速度越快
  delay: 0, //延迟执行时间默认
  repeat: Infinity, //循环次数 无限循环
  onComplete: (params: unknown) => {
    //当repeat循环次数用尽之后的回调 当repeat为无限循环 则永不触发
    //do something
    console.log(params)
  },
};
const scatterStyleLow: ScatterStyle = {
  color: "rgb(106, 231, 145)",
  duration: 2000, // 一个完成动画所需时间(单位毫秒)，值越小动画速度越快
  delay: 0, //延迟执行时间默认
  repeat: Infinity, //循环次数 无限循环
  onComplete: (params: unknown) => {
    //当repeat循环次数用尽之后的回调 当repeat为无限循环 则永不触发
    //do something
    console.log(params)
  },
};
const pathStyle: PathStyle = {
  color: "#cd79ff",
  show: true,
};
const pathStyleNormal: PathStyle = {
  color: "rgb(255, 168, 50)",
  show: true,
};
const pathStyleLow: PathStyle = {
  color: "rgb(106, 231, 145)",
  show: true,
};
const flyLineStyle: FlyLineStyle = {
  color: "#cd79ff",
  duration: 2000, // 一个完成动画所需时间(单位毫秒)，值越小动画速度越快
  delay: 0, //延迟执行时间默认
  repeat: Infinity, //循环次数 无限循环
};
const flyLineStyleNormal: FlyLineStyle = {
  color: "rgb(255, 168, 50)",
  duration: 2000, // 一个完成动画所需时间(单位毫秒)，值越小动画速度越快
  delay: 0, //延迟执行时间默认
  repeat: Infinity, //循环次数 无限循环
};
const flyLineStyleLow: FlyLineStyle = {
  color: "rgb(106, 231, 145)",
  duration: 2000, // 一个完成动画所需时间(单位毫秒)，值越小动画速度越快
  delay: 0, //延迟执行时间默认
  repeat: Infinity, //循环次数 无限循环
};
const lonLat = [
  { lon: { from: 112.45, to: 14 }, lat: { from: 34.62, to: 52 }, level: 1  }, 
  { lon: { from: 120.33, to: 115.0 }, lat: { from: 29.6, to: 38.7 }, level: 1  },
  { lon: { from: 121.25, to: -119.31 }, lat: { from: 31.35, to: 52.89 }, level: 1  },
  { lon: { from: 9.18, to: 121.02 }, lat: { from: 51.25, to: 29.69 }, level: 1  },
  { lon: { from: -1.84, to: -158.0 }, lat: { from: 53.79, to: 60.78 }, level: 2  },
  { lon: { from: 120.98, to: 101.97 }, lat: { from: 29.98, to: 24.94 }, level: 3  },
  { lon: { from: 120.98, to: 137.27 }, lat: { from: 29.98, to: -22.27 }, level: 2  },
  { lon: { from: 120.98, to: 45.81 }, lat: { from: 29.98, to: -18.99 }, level: 2  },
  { lon: { from: 120.98, to: 22.33 }, lat: { from: 29.98, to: -27.67 }, level: 3  },
  { lon: { from: 120.98, to: 8.62 }, lat: { from: 29.98, to: 17.91 }, level: 2  },
  { lon: { from: 120.98, to: -3.64 }, lat: { from: 29.98, to: 39.97 }, level: 1  },
  { lon: { from: 120.98, to: -69.58 }, lat: { from: 29.98, to: -37.57 }, level: 1  },
  { lon: { from: 120.98, to: -60.75 }, lat: { from: 29.98, to: 0.79 }, level: 1  },
  { lon: { from: 120.98, to: -60.75 }, lat: { from: 29.98, to: 0.79 }, level: 1  },
  { lon: { from: 120.98, to: -102.87 }, lat: { from: 29.98, to: 65.49 }, level: 2  },
  { lon: { from: 120.98, to: -74.16 }, lat: { from: 29.98, to: 2.37 }, level: 1  },
  { lon: { from: 120.98, to: 43.76 }, lat: { from: 29.98, to: 21.67 }, level: 1  },
  { lon: { from: 120.98, to: 138.86 }, lat: { from: 29.98, to: 36.77 }, level: 1  },
  { lon: { from: 120.98, to: 85.73 }, lat: { from: 29.98, to: 40.84 }, level: 2  },
  { lon: { from: 120.98, to: 21.58 }, lat: { from: 29.98, to: -3.10 }, level: 1  },
  { lon: { from: 120.98, to: 172.08 }, lat: { from: 29.98, to: -42.33 }, level: 1  },
  { lon: { from: 120.98, to: 123.25 }, lat: { from: 29.98, to: 49.96 }, level: 1  },
];
const flyLine: FlyLineItem[] = [];
lonLat.forEach(element => {
    flyLine.push({
        from: {
          id: 1,
          lon: element.lon.from, //经度
          lat: element.lat.from, //维度
          style: element.level == 1 ? scatterStyleLow : element.level == 2 ? scatterStyleNormal : scatterStyle, //字段解释参考下方链接
        },
        to: {
          id: 2,
          lon: element.lon.to, //经度
          lat: element.lat.to, //维度
          style: element.level == 1 ? scatterStyleLow : element.level == 2 ? scatterStyleNormal : scatterStyle, //字段解释参考下方链接
        },
        style: {
          pathStyle: element.level == 1 ? pathStyleLow : element.level == 2 ? pathStyleNormal : pathStyle, //config.pathStyle配置一致
          flyLineStyle: element.level == 1 ? flyLineStyleLow : element.level == 2 ? flyLineStyleNormal : flyLineStyle, //config.flyLineStyle配置一致
        },
      })
});

export { flyLine };
