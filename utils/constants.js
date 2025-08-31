// SCRAPERs XPATH
export const SCRAPER_SUBMITTED_CODE_NAME_XPATH = "/html/body/div[2]/div/div[1]/div/div[1]/h4/a";
export const SCRAPER_SUBMITTED_CODE_LANGUAGE_XPATH =
  "/html/body/div[2]/div/div[1]/div/div[2]/div[7]/div/div[1]/div/div[1]/span";
export const SCRAPER_SUBMITTED_CODE_DIV_XPATH =
  "/html/body/div[2]/div/div[1]/div/div[2]/div[7]/div/div[3]/div/div/div[3]/div/div[3]";

// Questions Solver XPath - Updated for new LeetCode UI
export const QUESTIONS_CODE_DIV_XPATH =
  "//div[contains(@class, 'monaco-editor')]";
export const QUESTIONS_SUBMIT_DIV_XPATH =
  "//button[contains(text(), 'Submit')]";
export const QUESTIONS_SUBMIT_ACCEPTED_XPATH =
  "//div[contains(text(), 'Accepted') or contains(text(), 'Solved')]";
export const QUESTIONS_LANGUAGE_BTN_XPATH =
  "//button[contains(text(), 'C++') or contains(text(), 'Python') or contains(text(), 'Java') or contains(text(), 'JavaScript')]";
export const QUESTIONS_LANGUAGE_DIV_XPATH =
  "//div[contains(@class, 'dropdown') or contains(@class, 'select')]//div[contains(text(), 'C++') or contains(text(), 'Python') or contains(text(), 'Java') or contains(text(), 'JavaScript')]";
export const IS_SOLUTION_ACCEPTED_DIV_XPATH = 
  "//div[contains(text(), 'Accepted') or contains(text(), 'Wrong Answer') or contains(text(), 'Runtime Error')]";


export const LEETCODER_ASCII_ART = `
     _                    _                _           
    | |                  | |              | |          
    | |     ___  ___  ___| |_ ___ ___   __| | ___ _ __ 
    | |    / _ \\/ _ \\/ _ \\ __/ __/ _ \\ / _| |/ _ \\  __|
    | |___|  __/  __/  __/ || (_| (_) | (_| |  __/ |   
    \\_____/\\___|\\___|\\___|\\__\\___\\___/ \\__,_|\\___|_|
    
    Developed by : Chanpreet Singh, Aryan Singh, Himanshu Upreti
    Github Link : https://github.com/chanpreet3000/leetcode-bot
    `;

export const LEETCODER_MODE_QUESTION = `
     Select a mode
     [1] Start Leetcode Bot.
     [2] Scrape Solved Leetcode Problems.
     [other] Exit.
    `;

export const EXITING_LEETCODER = `Thanks for using Leetcoder. Please report any bugs/issues Github Link : https://github.com/chanpreet3000/leetcode-bot`;