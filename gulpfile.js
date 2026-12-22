const { src, dest, watch, series } = require('gulp');
const sass = require('gulp-sass')(require('sass'));

function styles() {
  return src('styles/main.scss')
    .pipe(sass())
    .pipe(dest('dist/css'));
}

function watchStyles() {
  return watch('styles/**/*.scss', styles);
}

exports.styles = styles;
exports.watch = series(styles, watchStyles);
exports.default = styles;
