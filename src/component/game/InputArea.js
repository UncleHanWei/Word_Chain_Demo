import { useRef } from 'react';

import WordSource from "../../WordSource.json"


// 萌典只收「臺」的寫法 (舞臺、臺灣)，玩家常打的「台」換成「臺」再比對
const normalizeWord = word => word.replace(/台/g, '臺');

function InputArea(props) {
  const inputRef = useRef(null);
  // 查詢萌典期間鎖住，避免連按造成重複送出
  const isCheckingRef = useRef(false);
  const topic = props.topic;

  const updateMsg = (msg) => {
    props.updateMsg(msg)
  }

  // 戳唐鳳寫的萌典 API 看有沒有這個詞
  const findWordInMoedict = (word) => {
    return new Promise((rs, rj) => {
      var requestOptions = {
        method: 'GET',
        redirect: 'follow',
      };
      fetch(`https://www.moedict.tw/raw/${word}`, requestOptions)
        // fetch 遇到 404 不會 reject，查無此詞時要看 response.ok
        .then(response => rs(response.ok))
        .catch(error => rs(false));

    })
  }

  const checkHasWord = async (word) => {
    word = normalizeWord(word);
    if (WordSource['word-list'].some(w => normalizeWord(w) === word)) {
      return true
    }
    return await findWordInMoedict(word)
  }

  const checkInput = async (event) => {
    if (event.type === "keydown") {
      // 輸入法選字時按 Enter 不算送出 (Safari 選字時 isComposing 為 false，需另判斷 keyCode 229)
      if (event.key !== "Enter" || event.nativeEvent.isComposing || event.keyCode === 229) {
        return
      }
    }
    // 按「確認」鈕後焦點回到輸入框，方便繼續打字
    inputRef.current.focus();
    if (isCheckingRef.current) {
      return
    }
    let userAns = inputRef.current.value;
    if (userAns.length !== 1) {
      updateMsg('只能輸入一個字')
      return
    }
    let word = topic + userAns;
    if (props.usedWords.some(w => normalizeWord(w) === normalizeWord(word))) {
      updateMsg('不能造重複的詞')
      props.addFail();
      return
    }
    let checkRes;
    isCheckingRef.current = true;
    try {
      checkRes = await checkHasWord(word)
    } finally {
      isCheckingRef.current = false;
    }
    if (!checkRes) {
      updateMsg('不在字詞列表中')
      props.addFail();
      return
    }

    updateMsg('')
    inputRef.current.value = '';
    // 題目、棋盤與造過的詞都會由 answers 自動更新
    props.addAnswer(userAns);
  }

  return (
    <>
      <div className="input-group flex-grow-1">
        <span className="input-group-text" id="inputGroup-sizing-default">{topic}</span>
        <input ref={inputRef} type="text" className="form-control" onKeyDown={checkInput} autoFocus />
      </div>
      <button className="btn btn-secondary flex-shrink-0" type="button" id="button-addon2" onClick={checkInput}>確認</button>
    </>
  );
}

export default InputArea;