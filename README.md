# Rennwerke · Proposta de Parceria Técnica & Spin-off Automotivo

Pitch deck executivo em React + Vite + GSAP (1920×1080 escalável), construído a partir do inventário real dos projetos de eletrônica embarcada locais.

## Como rodar

```powershell
cd C:\Users\T\dev\rennwerke-pitch
pnpm start
```

Abra `http://localhost:5178/`.

## Atalhos

`→` / `Espaço` / `Enter` avança · `←` volta · `1–7` pula de cena · `R` repete cena · `F` tela cheia · `H` ajuda.

## Fontes técnicas mapeadas

| Produto / Slide | Evidência nos arquivos locais |
| --- | --- |
| EGT-CAN v2 + Switchpanel (Cena 4) | `C:/Users/T/Documents/Arduino/carduino/egt_can1.2/egt_can1.2.ino`, `C:/Users/T/Documents/3d/build_egtcan2_case_tritan.py` (PCB 81×54 mm, 8 canais, CAN 1 Mbps 29-bit 100 Hz, porta `SW_PANEL`, case Tritan) |
| Display CAN OLED + BT (Cena 4) | `C:/Users/T/Documents/Arduino/carduino/ft_oled_can_1.4/ft_oled_void_1.4/ft_oled_void_1.4.ino` (OLED 128×64 SPI, MCP2515 1 Mbps, MAP/óleo/comb./O2 + ponte Bluetooth) |
| Alarme, Bloqueio & Conforto BLE (Cena 4) | `C:/alarme_bmw_pio_idf/src/main.cpp` (`firmware.bin`, ESP32 IDF, tag presença RSSI safety-critical, corte de bomba, vidros/teto, milhas PWM, OTA) e `C:/Users/T/dev/bmw-e36-comfort-app` (APK Android) |
| ECU Programável Zynq-7010 (Cena 5) | `C:/Users/T/Documents/devices/DESCRITIVO_TECNICO_ECU_ZYNQ.md`, `firmware_fpga/PLATFORM_VALIDATION.md` (PCB 6 camadas 96,5×96,5 mm, 0 ERC/DRC, 7 módulos Verilog + 12 TBs, WNS `+0,802 ns`, 33 módulos C ARM + 10 testes, TunerStudio + ECU Studio Web, pendências reais para lote piloto) |
