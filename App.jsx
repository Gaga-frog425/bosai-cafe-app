export default function App() {
  const checks = [
    '飲み水を3日分備蓄している',
    '非常食を用意している',
    '避難場所を知っている',
    '家族との連絡方法を決めている'
  ];

  return (
    <div className="min-h-screen bg-[#f4f8f1] p-4 text-gray-800">
      <div className="max-w-3xl mx-auto space-y-6">
        <header className="bg-[#2f6f4f] text-white rounded-3xl p-6 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="text-7xl">🐸</div>
            <div>
              <h1 className="text-4xl font-bold mb-2">みんなの気象防災カフェ</h1>
              <p className="text-2xl">LINEみたいに学べる防災ページ</p>
            </div>
          </div>
        </header>

        <section className="bg-white rounded-3xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold mb-4 text-[#2f6f4f]">
            会話で学ぼう
          </h2>

          <div className="bg-[#d8f5d0] rounded-3xl p-5 space-y-4">
            <div className="flex justify-start">
              <div className="bg-white rounded-3xl px-5 py-4 text-2xl shadow">
                こんにちは😊 一緒に防災チェックしてみましょう！
              </div>
            </div>

            <div className="flex justify-end">
              <div className="bg-[#ffeddc] rounded-3xl px-5 py-4 text-2xl shadow">
                警報って、いつ避難すればいいの？
              </div>
            </div>

            <div className="flex justify-start">
              <div className="bg-white rounded-3xl px-5 py-4 text-2xl shadow">
                レベル4「避難指示」が出たら避難開始です！
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold mb-5 text-[#d98a41]">
            YES / NO 防災チェック
          </h2>

          <div className="space-y-4">
            {checks.map((item, index) => (
              <div key={index} className="bg-[#fff7ef] rounded-2xl p-5">
                <p className="text-2xl font-semibold mb-4">
                  {index + 1}. {item}
                </p>

                <div className="flex gap-3">
                  <button className="bg-[#5b9b6f] text-white text-2xl px-6 py-3 rounded-2xl">
                    YES
                  </button>

                  <button className="bg-[#d98a41] text-white text-2xl px-6 py-3 rounded-2xl">
                    NO
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold mb-4 text-[#2f6f4f]">
            避難レベル
          </h2>

          <div className="space-y-4">
            <div className="bg-blue-50 rounded-2xl p-5 text-2xl">
              レベル3：高齢者等避難
            </div>

            <div className="bg-orange-50 rounded-2xl p-5 text-2xl">
              レベル4：避難指示
            </div>

            <div className="bg-red-50 rounded-2xl p-5 text-2xl">
              レベル5：命を守る行動
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
