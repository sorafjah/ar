# ARぴよパンダ

印刷したカードにカメラを向けると、机の上にどうぶつがあらわれるWebアプリです。
https://sorafjah.github.io/ar/

- どうぶつのカード：ひよこ・ぱんだ・ひつじ・コーギー（置くと3びきずつ）
- ママ：近くのどうぶつと同じ種類になり、行列で歩きます
- ごはん：みんなが集まって食べます
- 机をなぞるとついてきます。さわるとはねたり、ごろんと転がったりします

カードの認識と位置の計算は自前（detect.js / tracker.js）、描画は three.js（lib/）です。

## どうぶつ
ぱんだ・ひつじ・コーギーのモデル（glb/）は sorafjah/threejs のものを使っています。読み込みは lib/ の three.js 付属 GLTFLoader・SkeletonUtils。
