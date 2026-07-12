
export function handleAboutLogic() {

    // handle values-tabs section
    const highlightTabs= document.querySelectorAll('.highlight-btn');
    const highlightContents= document.querySelectorAll('.highlight-tab-content');

    // click on each highlight btn
    highlightTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            displayHighlightContent(tab.dataset.target);
        });
    });

    // to display default content
    if (highlightTabs.length > 0) {
        displayHighlightContent(highlightTabs[0].dataset.target);
    }

    function displayHighlightContent(targetName) {

        // hide all contents
        highlightContents.forEach(content => {
            content.style.display = 'none';
        });

        // remove active from all tabs
        highlightTabs.forEach(tab => {
            tab.classList.remove('active-tab');
        });

        // show selected content
        document.querySelector(`#${targetName}`).style.display = 'block';

        // activate tab
        document.querySelector(`[data-target="${targetName}"]`)
            .classList.add('active-tab');
    }

    const  highlightTextList= document.querySelectorAll('.highlight-list .highlight-text');

    highlightTextList.forEach(highlightText => {
        highlightText.insertAdjacentHTML('beforebegin',`<span class="about-highlight-list-icon"> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 50 50" style="enable-background:new 0 0 50 50;" xml:space="preserve"><path d="M50,8.1c-0.1-1.3-0.8-2.4-1.8-3.2c-2.1-1.7-5.1-1.3-6.8,0.8L18.6,34.1L8.2,23.8c-1.9-1.9-4.9-1.9-6.8,0 C0.5,24.7,0,25.9,0,27.2c0,1.3,0.5,2.5,1.4,3.4l14.1,14.1c0.9,0.9,2.1,1.4,3.4,1.4c0.1,0,0.2,0,0.3,0c1.4-0.1,2.6-0.7,3.5-1.8 l26.2-32.7C49.7,10.7,50.1,9.4,50,8.1z"></path></svg> </span>`);
    });
    




    // handle strengths-cards section
    const strengthsCards= document.querySelectorAll('.about-strengths-card');

    strengthsCards.forEach(strengthsCard => {
        strengthsCard.addEventListener('mouseenter', () => {
            strengthsCards.forEach(touchedCard => {
                touchedCard.classList.remove('active-strengths-card');
                strengthsCard.classList.add('active-strengths-card');
            });
        });
    });

}