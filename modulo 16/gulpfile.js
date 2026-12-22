const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const uglify = require('gulp-uglify');

// Tarefa de SASS
function compilaSass() {
    return gulp.src('./src/styles/*.scss')
        .pipe(sass({ outputStyle: 'compressed' }))
        .pipe(gulp.dest('./dist/css'));
}

// Copia os arquivos binários sem corrompê-los no Gulp 5.
function copiaImagens() {
    return gulp.src('./src/images/**/*', { encoding: false })
        .pipe(gulp.dest('./dist/images'));
}

// Otimização opcional: requer os binários de imagem do imagemin.
function comprimeImagens() {
    const imagemin = require('gulp-imagemin');
    return gulp.src('./src/images/**/*', { encoding: false })
        .pipe(imagemin())
        .pipe(gulp.dest('./dist/images'));
}

// Tarefa de JavaScript
function comprimeJS() {
    return gulp.src('./src/scripts/*.js')
        .pipe(uglify())
        .pipe(gulp.dest('./dist/js'));
}

// ESSA LINHA É OBRIGATÓRIA PARA O COMANDO "npx gulp" FUNCIONAR:
exports.default = gulp.parallel(compilaSass, copiaImagens, comprimeJS);
exports.optimizeImages = comprimeImagens;