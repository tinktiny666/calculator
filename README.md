# 简易计算器

一个纯前端网页计算器，可部署到 GitHub Pages。

## 功能

- 基本四则运算（加、减、乘、除）
- 小数点输入
- 百分比计算
- 清除（AC）和删除（←）功能
- 键盘支持
- 响应式设计，适配移动端和桌面端
- 错误处理（如除以零）

## 文件结构

```
calculator/
├── index.html    # HTML 结构
├── style.css     # 样式文件
├── script.js     # 计算逻辑
└── README.md     # 说明文档
```

## 本地测试

1. 克隆或下载此仓库到本地
2. 用浏览器打开 `index.html` 文件即可使用计算器
3. 无需任何构建步骤或依赖安装

## 部署到 GitHub Pages

1. 将此项目推送到 GitHub 仓库
2. 在仓库设置中找到 "Pages" 选项
3. 选择来源为 `main` 分支（或 `master` 分支）和 `/（根）` 文件夹
4. 保存设置后，GitHub 会提供一个类似 `https://username.github.io/repository-name/` 的链接
5. 访问该链接即可看到您的计算器

## 自定义

- 修改 `style.css` 可以更改计算器的外观（颜色、圆角、阴影等）
- 修改 `script.js` 可以添加更多功能或调整计算逻辑

## 浏览器兼容性

支持所有现代浏览器：
- Chrome
- Firefox
- Safari
- Edge

## 许可证

此项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件（如有）