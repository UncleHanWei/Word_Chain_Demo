import { useRef, useContext, useEffect } from 'react';
import { TopicContex, GameTargetContex, GameStateContex } from './GameArea'

import GameConfig from '../../GameConfig';
import WordSource from "../../WordSource.json"

import BoardGrid from './BoardGrid';


function InputArea(props) {
  const inputRef = useRef(null);
  // 查詢萌典期間鎖住，避免連按造成重複送出
  const isCheckingRef = useRef(false);
  const topic = useContext(TopicContex)
  const gameTarget = useContext(GameTargetContex)
  const gameState = useContext(GameStateContex);
  let boardIndex = props.boardIndex;
  let allUserAns = props.allUserAns;

  useEffect(() => {
    if (boardIndex === gameTarget || !gameState) {
      props.updateGameState(false);
      document.getElementById("gameover-btn").click();
    }
  }, [gameTarget, props, gameState, boardIndex])

  if (boardIndex === gameTarget || !gameState) {
    return
  }

  const updateMsg = (msg) => {
    GameConfig.remindingMSG = msg
    props.updateMsg(GameConfig.remindingMSG)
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
    let findWordRes = await findWordInMoedict(word)
    if (findWordRes) {
      return true
    }
    if (WordSource['word-list'].includes(word)) {
      return true
    }
    return false
  }

  const checkInput = async (event) => {
    if (event.type === "keydown") {
      // 輸入法選字時按 Enter 不算送出 (Safari 選字時 isComposing 為 false，需另判斷 keyCode 229)
      if (event.key !== "Enter" || event.nativeEvent.isComposing || event.keyCode === 229) {
        return
      }
    }
    if (isCheckingRef.current) {
      return
    }
    let userAns = inputRef.current.value;
    if (userAns.length !== 1) {
      updateMsg('只能輸入一個字')
      return
    }
    if (allUserAns.includes(userAns)) {
      updateMsg('不能使用重複的字')
      return
    }
    let checkRes;
    isCheckingRef.current = true;
    try {
      checkRes = await checkHasWord(`${topic+userAns}`)
    } finally {
      isCheckingRef.current = false;
    }
    if (!checkRes) {
      updateMsg('不在字詞列表中')
      return
    }

    updateMsg('')
    props.updateTopic(userAns);
    props.board[boardIndex] = <BoardGrid class={""} key={boardIndex} value={userAns} />
    props.updateBoard(props.board)
    boardIndex++;
    if(!(boardIndex === gameTarget)) {
      props.board[boardIndex] = <BoardGrid class={"border-5 border-secondary-subtle"} key={boardIndex} />
    }
    inputRef.current.value = '';
    allUserAns.push(userAns)
 
    // 更新使用者的輸入的狀態
    props.updateBoardIndex(boardIndex);
    props.updateAllUserAns(allUserAns);
  }

  return (
    <div className="input-group mb-3 w-75">
      <span className="input-group-text" id="inputGroup-sizing-default">{topic}</span>
      <input ref={inputRef} type="text" className="form-control" onKeyDown={checkInput} onBlur={e => e.target.focus()} />
      <button className="btn btn-secondary" type="button" id="button-addon2" onClick={checkInput}>確認</button>
    </div>
  );
}

export default InputArea;