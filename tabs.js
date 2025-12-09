document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.tab');
    const contentPanes = document.querySelectorAll('.content-pane');
    const continueBtn = document.getElementById('continue-btn');
    
    const visitedTabs = new Set();
    const totalTabs = 4;
    
    const firstTab = document.querySelector('.tab[data-tab="1"]');
    firstTab.classList.add('active', 'visited');
    visitedTabs.add('1');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.dataset.tab;
            
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            contentPanes.forEach(pane => pane.classList.remove('active'));
            document.getElementById(`content-${tabId}`).classList.add('active');
            
            if (!visitedTabs.has(tabId)) {
                visitedTabs.add(tabId);
                this.classList.add('visited');
            }
            
            checkAllTabsVisited();
        });
    });
    
    function checkAllTabsVisited() {
        if (visitedTabs.size === totalTabs) {
            continueBtn.disabled = false;
        }
    }
    
});