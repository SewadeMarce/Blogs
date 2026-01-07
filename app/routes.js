import { index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.jsx"),
    route('/home','home/page.jsx'),
    route('/views','views/page.jsx')

];
