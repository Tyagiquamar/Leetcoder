import {getBrowserDetails} from "./managers/BrowserManager.js";
import Logger from "./utils/Logger.js";
import LeetcoderAuthenticator from "./leetcoder/LeetcoderAuthenticator.js";

async function debugSelectors() {
  try {
    Logger.success("🔍 Starting LeetCode UI Selector Debug...");
    
    // Login first
    await LeetcoderAuthenticator.loginUser();
    
    const {page} = await getBrowserDetails();
    
    // Navigate to a problem page
    await page.goto('https://leetcode.com/problems/two-sum/', {
      waitUntil: "networkidle2",
    });
    
    Logger.success("📄 Navigated to Two Sum problem page");
    
    // Wait for page to load
    await page.waitForTimeout(5000);
    
    // Take a screenshot for debugging
    await page.screenshot({ path: './debug-screenshot.png', fullPage: true });
    Logger.success("📸 Screenshot saved as debug-screenshot.png");
    
    // Method 1: Find language selector by text content
    Logger.success("🔍 Searching for language selector by text...");
    
    const languageTexts = ['C++', 'Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'C#', 'PHP', 'Swift', 'Kotlin', 'Go', 'Rust', 'Ruby', 'Scala', 'Racket', 'Erlang', 'Elixir', 'Dart'];
    
    for (const langText of languageTexts) {
      try {
        // Find elements containing the language text using XPath
        const elements = await page.$x(`//*[contains(text(), '${langText}')]`);
        
        if (elements.length > 0) {
          Logger.success(`✅ Found ${elements.length} elements containing "${langText}":`);
          
          for (let i = 0; i < Math.min(3, elements.length); i++) {
            const element = elements[i];
            const tagName = await element.evaluate(el => el.tagName);
            const className = await element.evaluate(el => el.className || '');
            const ariaLabel = await element.evaluate(el => el.getAttribute('aria-label') || '');
            const isClickable = await element.evaluate(el => {
              const style = window.getComputedStyle(el);
              return style.pointerEvents !== 'none' && style.display !== 'none' && style.visibility !== 'hidden';
            });
            
            Logger.warn(`  Element ${i + 1}: Tag="${tagName}" Class="${className}" AriaLabel="${ariaLabel}" Clickable="${isClickable}"`);
            
            // Get XPath for this element
            const xpath = await element.evaluate(el => {
              if (el.id) return `//${el.tagName.toLowerCase()}[@id="${el.id}"]`;
              if (el.className) return `//${el.tagName.toLowerCase()}[contains(@class, "${el.className.split(' ')[0]}")]`;
              return `//${el.tagName.toLowerCase()}[contains(text(), "${langText}")]`;
            });
            Logger.warn(`  XPath: "${xpath}"`);
            Logger.warn(`  ---`);
          }
        }
      } catch (err) {
        // Ignore errors
      }
    }
    
    // Method 2: Find submit button by text
    Logger.success("🔍 Searching for submit button...");
    const submitElements = await page.$x("//*[contains(text(), 'Submit') or contains(text(), 'submit')]");
    
    if (submitElements.length > 0) {
      Logger.success(`✅ Found ${submitElements.length} submit elements:`);
      
      for (let i = 0; i < Math.min(3, submitElements.length); i++) {
        const element = submitElements[i];
        const tagName = await element.evaluate(el => el.tagName);
        const className = await element.evaluate(el => el.className || '');
        const text = await element.evaluate(el => el.textContent || el.innerText || '');
        
        Logger.warn(`  Element ${i + 1}: Tag="${tagName}" Class="${className}" Text="${text.trim()}"`);
        
        // Get XPath for this element
        const xpath = await element.evaluate(el => {
          if (el.id) return `//${el.tagName.toLowerCase()}[@id="${el.id}"]`;
          if (el.className) return `//${el.tagName.toLowerCase()}[contains(@class, "${el.className.split(' ')[0]}")]`;
          return `//${el.tagName.toLowerCase()}[contains(text(), "Submit")]`;
        });
        Logger.warn(`  XPath: "${xpath}"`);
        Logger.warn(`  ---`);
      }
    }
    
    // Method 3: Find code editor
    Logger.success("🔍 Searching for code editor...");
    const editorElements = await page.$$('.monaco-editor');
    
    if (editorElements.length > 0) {
      Logger.success(`✅ Found ${editorElements.length} Monaco editor elements`);
      
      for (let i = 0; i < editorElements.length; i++) {
        const element = editorElements[i];
        const className = await element.evaluate(el => el.className || '');
        const id = await element.evaluate(el => el.id || '');
        
        Logger.warn(`  Editor ${i + 1}: Class="${className}" ID="${id}"`);
        
        // Get XPath for this element
        const xpath = await element.evaluate(el => {
          if (el.id) return `//div[@id="${el.id}"]`;
          return `//div[contains(@class, "monaco-editor")]`;
        });
        Logger.warn(`  XPath: "${xpath}"`);
        Logger.warn(`  ---`);
      }
    }
    
    Logger.success("🎯 Debug complete! Check the screenshot and logs above.");
    
  } catch (err) {
    Logger.error("❌ Debug failed:", err);
  }
}

debugSelectors(); 