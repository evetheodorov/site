# 蓝海导航

自用的静态网站导航页，浅蓝配色，纯原生 HTML / CSS / JS 编写，直接打开或丢到静态托管平台就能用。

## 文件说明

- `index.html`：页面结构
- `css/style.css`：样式文件
- `js/sites.js`：网站列表配置
- `js/main.js`：页面渲染、搜索筛选与运行计时

## 添加新网站

直接修改 `js/sites.js`，往对应分类的 `items` 里加一条记录就行：

```js
{
  name: '网站名称',
  url: 'https://example.com',
  desc: '简短介绍',
  tags: ['标签']
}
```
