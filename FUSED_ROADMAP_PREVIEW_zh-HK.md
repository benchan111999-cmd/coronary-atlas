# 冠狀動脈圖譜｜Alpha.12 雙語融合開發預覽
基線 develop：`ae65457dd118e511d551482a480f218009eb2f0c`。此為私下交接包，不是已部署的網站。

## 開啟
解壓整個 ZIP，保持檔案同一目錄。在桌面瀏覽器開啟 `index.html`（繁中）或 `en.html`（English），在原有投照工具列點選「融合管腔（預覽）」／“Fused lumen (preview)”。若瀏覽器限制本機檔案，可在解壓目錄執行 `python -m http.server 8000` 後開啟 `http://localhost:8000/index.html`。原有造影示意、分段色彩、3D 表面仍保留；原有 3D 表面模式的 CDN 規則不變。

融合資料只在選取新模式時載入。兩個投照共用供應型、RCA／LCA／全冠脈、Ramus、血管選取與充填進度。視角與放大仍各自控制。點中多候選交界會顯示候選而不自動判定分段。切出融合模式可以重新獨立切換合成側支；融合網格保留原有全套分支，不能逐條關掉。連續充填是教學上的表面到達順序，不是生理血流或實際 X 光。

固定網格、法線、三角面、候選分段與充填數值從原 Review 2 HTML 逐字抽出，沒有重新生成。來源 HTML SHA256：`09d445a7ccc02a75142ddf1636aa67e4097b636858711573d52e5f992d0ba442`；對應模型 Git blob：`5e4d76c3bbdb9839d13709dee735a8b77d22083c`。此處整合不會修正 0.11 未見取樣的 3 個 Ramus 重建失敗；不標示可任意重新生成、不合併 main、不作臨床驗收。

## Colorado／FDA CAG 資料獨立進度
[校方原始來源](https://medschool.cuanschutz.edu/cardiology/research/3d-coronary-imaging/fda-collaboration)：四個 human RCA／LCA ZIP 都已下載並通過 ZIP 完整性檢查。40 個模型檔均可解析；40 個重建資料夾內共 160 張配對 GIF，全部可解碼，均是靜態單幀（512×480 或 512×512），不是 DICOM 或 cine loop。LCA 有分段模型及 Diag、LCx、OM 分叉；RCA 有 PDA 與 marginal 分叉分層。3DM 長度單位欄為厘米；40 份只有 Perspective、Front、Right、Top 的常規視角，沒有 named views。檔案清單沒有獨立的校準檔，GIF 沒有 comment 欄；目前未找到可證明對應 GIF 的 C-arm 角度或投影矩陣。不能把 Rhino 視角當投照角度，也不能從這批資料驗證 peri-crux 與心肌的空間關係。

因此可先挑 LAD／Diagonal 與 LCx／OM，各做一例相同分叉的**定性**投照重疊／縮短比對；若要報角度誤差，須先取得獨立的投照記錄或可驗證的校準，分開評估擬合與保留視角。原 GIF 與 3DM 未納入此 ZIP，亦未公開轉載。

| 校方檔案 | SHA-256 |
|---|---|
| Human LCA Group1 | 9e03f8d8eb717d7213ae7b8353fbcf2def9b49f576d7496d8afd7e1a9a909e08 |
| Human LCA Group2 | d0f1bf487cc8f820cbe2d494abc906eb89f458461050a7050fbef7b0c77ea623 |
| Human RCA Group1 | c8aea930fcde384ef139df91008bf4beb9ea6380e932e8e9b72f254ac969c832 |
| Human RCA Group2 | a0d68cb93b02225f71fc375a5822bc5004a2236f0833b6b36638b0f80c80153b |

## 實際驗收
- 繁中桌面尺寸 1280px、英文 390px：Chromium 軟件 WebGL 路徑實際渲染，不是 Safari 實機。每種語言遍歷 18 組（供應型 × Ramus × 顯示範圍）；兩窗同步標亮、35% 充填、角度獨立、表面拾取、返回原造影模式均通過。最終版亦以可見三角面確認多候選交界在兩個頁面均顯示候選。
- Canvas 演算法在離線測試中通過 35% 多邊形裁剪，瀏覽器備用路徑（尤其低階手機的效能）及本整合版 Safari 實機仍待確認。可沿用舊測試檔，不會覆蓋原 Review 2。
- 無改動 GitHub、main 或公開網站；這個離線交接版本並非 merge-ready。沒有混入臨床病例資料。
