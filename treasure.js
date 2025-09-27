 class TreasureMap {
            static async getInitialClue() {
                await delay(1000);
                return "在古老的图书馆里找到了第一个线索：'月光下的石像指向真相'";
            }

            static async decodeAncientScript(clue) {
                await delay(1500);
                if (!clue) throw new Error("没有线索可以解码!");
                return "解码成功!宝藏在一座古老的神庙中，需要三把钥匙才能打开...";
            }

            static async findKey(keyNumber) {
                await delay(1200);
                const locations = ["瀑布后的洞穴", "古树顶端", "地下迷宫"];
                const random = Math.random();
                if (random < 0.3) {
                    throw new Error(`寻找第${keyNumber}把钥匙时遇到了陷阱!`);
                }
                return `在${locations[keyNumber-1]}找到了第${keyNumber}把钥匙!`;
            }

            static async solvePuzzle(keys) {
                await delay(1000);
                if (keys.length === 3) {
                    return "成功解开古老谜题!神庙大门缓缓打开...";
                }
                return "钥匙不足，但可以尝试破解...";
            }

            static async searchTemple(location) {
                await delay(2000);
                const random = Math.random();
                if (random < 0.4) {
                    throw new Error("糟糕!遇到了神庙守卫!");
                }
                return "找到了一个神秘的箱子，上面有三个钥匙孔...";
            }

            static async openTreasureBox(keys) {
                await delay(1000);
                if (keys && keys.length === 3) {
                    return "🎉 恭喜!你找到了传说中的宝藏 - 一颗发光的魔法水晶!";
                }
                return "找到了宝藏，但似乎缺少了些什么...";
            }
        }

        function delay(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }

        const log = document.getElementById('log');
        const progress = document.getElementById('progress');
        const result = document.getElementById('result');
        const adventurer = document.querySelector('.adventurer');
        const startBtn = document.getElementById('startBtn');
        const keys = [1, 2, 3].map(i => document.getElementById(`key${i}`));

        function addLog(message, type = 'info') {
            const entry = document.createElement('div');
            entry.className = 'log-entry';
            entry.innerHTML = message;
            log.appendChild(entry);
            log.scrollTop = log.scrollHeight;
        }

        function updateProgress(percent) {
            progress.style.width = percent + '%';
        }

        function updateAdventurer(position) {
            const positions = [10, 30, 50, 70, 90];
            adventurer.style.left = `${positions[position] || 90}%`;
        }

        function foundKey(keyNumber) {
            keys[keyNumber - 1].classList.add('found');
        }

        async function startAdventure() {
            startBtn.disabled = true;
            log.innerHTML = '';
            result.innerHTML = '';
            updateProgress(0);
            updateAdventurer(0);
            keys.forEach(key => key.classList.remove('found', 'bounce'));
            
            try {
                addLog("🔍 开始寻宝探险...", 'start');
                updateProgress(10);
                updateAdventurer(1);

                // 获取初始线索
                const clue = await TreasureMap.getInitialClue();
                addLog("📜 " + clue);
                updateProgress(20);
                updateAdventurer(2);

                // 解码线索
                const location = await TreasureMap.decodeAncientScript(clue);
                addLog("🔐 " + location);
                updateProgress(30);
                updateAdventurer(3);

                // 寻找三把钥匙
                addLog("🗝️ 开始寻找三把神秘钥匙...");
                const foundKeys = [];
                
                for (let i = 1; i <= 3; i++) {
                    const keyResult = await TreasureMap.findKey(i);
                    addLog("🔑 " + keyResult);
                    foundKeys.push(i);
                    foundKey(i);
                    keys[i-1].classList.add('bounce');
                    updateProgress(30 + i * 15);
                }

                // 解谜题
                const puzzleResult = await TreasureMap.solvePuzzle(foundKeys);
                addLog("🧩 " + puzzleResult);
                updateProgress(80);
                updateAdventurer(4);

                // 搜索神庙
                const box = await TreasureMap.searchTemple(location);
                addLog("🏛️ " + box);
                updateProgress(90);

                // 打开宝箱
                const treasure = await TreasureMap.openTreasureBox(foundKeys);
                addLog("💎 " + treasure);
                updateProgress(100);
                updateAdventurer(5);

                result.innerHTML = treasure;
                result.style.color = '#ffd700';
                result.classList.add('bounce');

            } catch (error) {
                addLog("❌ " + error.message, 'error');
                result.innerHTML = "探险失败! " + error.message;
                result.style.color = '#ff6b6b';
            } finally {
                startBtn.disabled = false;
            }
        }

        function resetAdventure() {
            log.innerHTML = '';
            result.innerHTML = '';
            updateProgress(0);
            updateAdventurer(0);
            keys.forEach(key => {
                key.classList.remove('found', 'bounce');
            });
            startBtn.disabled = false;
        }