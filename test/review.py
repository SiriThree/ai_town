from pathlib import Path
import json,csv
root=Path(__file__).resolve().parent
baseline=json.loads((root/'static-023.json').read_text())
notes=[
('页面地址','去掉 PAGE 覆盖，只读应用同目录页面，限制大小与可写权限','storage23.readAsset','H01、B04'),
('数据库权限','打开前拒绝链接，验证 SQLite 文件头，对描述符设 0600','storage23.prepareDb','H02–04、H11–12'),
('衣色编号','整数、非负及上界检查通过后才读衣色','landmarks22.pick','H10、F01'),
('证书读取','只接受普通文件，检查大小、PEM 标记及写权限','storage23.readAsset','H05、B01'),
('私钥读取','要求当前用户持有且组与其他用户无权限','storage23.readAsset','H06、B01'),
('授权文件','独占创建，限制权限、大小、后缀和链接数','storage23.writeClaim','H07–09、S02'),
('出生地点','跳转前使用统一地点范围检查，保留合法编号 0','landmarks22.gateAt','H10、联机'),
('审批决定','只允许三种动作，显式映射状态，保留待审条件','office.apply','F16–19、S15'),
('学生服装','过滤非法快照行，再从已确认的居民对象读 fabric','online22.world','H10、快照'),
('学生配色','复用已验证对象提取 tint，移除第二次动态取值','online22.world','H10、快照'),
('AI 身份','按主持人和居民列表长度选取，无效编号无法进入对话','social228.person','H10、对话'),
('AI 所在地','读取计划时排除无效地点，定位使用 gateAt','social228.positions','H10、邀约'),
('邀约目的地','写入计划前核对地点，复用验证后的地点名','social228.propose','F14、邀约'),
('模型上下文','按有效角色取地点，缺失时回退到校园','social228.handle','本地模型'),
('靠近判断','使用主持人枚举的有界编号读取角色坐标','social228.tick','主动招呼'),
('离开范围','Map.delete 只清理当前 AI 的相遇计时','social228.tick','主动招呼'),
('首次相遇','Map.has 区分无记录和时间值为零','social228.tick','主动招呼'),
('记录相遇','Map.set 以数字键隔离角色计时','social228.tick','主动招呼'),
('招呼冷却','Map.get 读取同角色上次招呼时间','social228.tick','主动招呼'),
('更新招呼','Map.set 只更新本角色的招呼时刻','social228.tick','主动招呼'),
('主动邀约','Map.get 获取停留时长，保留 18 秒门槛','social228.tick','自主邀约')]
raw=[(f['file'],m[0],m[1]) for f in baseline for m in f['messages']]
assert len(raw)==len(notes)==21
rows=[['编号','原位置','检查对象','处理方式','当前代码','复核依据']]
for i,((file,line,rule),(topic,fix,where,proof)) in enumerate(zip(raw,notes),1):
 assert ('fs-filename' in rule)==(i in (1,2,4,5,6))
 rows.append([f'A{i:02}',f'{file}:{line}',topic,fix,where,proof])
with open(root/'review.csv','w',encoding='utf-8-sig',newline='') as f:csv.writer(f).writerows(rows)
(root/'review.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2))
print('21 findings mapped')
