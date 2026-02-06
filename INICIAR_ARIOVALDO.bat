@echo off
echo ========================================
echo   INICIANDO PROJETO DO ARIOVALDO
echo ========================================
echo.

cd /d "P:\BARBEARIA_FINANCEIRO\BarberCash-Ariovaldo"

echo Verificando dependencias...
if not exist "node_modules" (
    echo Instalando dependencias pela primeira vez...
    call npm install
)

echo.
echo Iniciando servidor...
echo.
echo ========================================
echo   PROJETO: BarberCash - Ariovaldo
echo   FIREBASE: barbercash-ariovaldo
echo   USUARIO: admin
echo   SENHA: Ario@2026
echo ========================================
echo.

call npm run dev

pause
