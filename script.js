function markCompleted(btn){
    btn.classList.add('completed');
}

function toggleSection(id){
    let sections = document.querySelectorAll('.hidden-section');
    sections.forEach(sec => {
        sec.style.display = (sec.id === id) ? 'block' : 'none';
    });
}

function applyOutline(id, colorId, widthId, styleId, btn){
    let color = document.getElementById(colorId).value;
    let width = document.getElementById(widthId).value + "px";
    let style = document.getElementById(styleId).value;
    document.getElementById(id).style.outline = `${width} ${style} ${color}`;
    markCompleted(btn);
    showActivity("Qual propriedade define a cor da borda externa do elemento?", ["outline-color", "border-color", "text-color"], "outline-color");
}

function applyText(id, colorId, alignId, decorationId, transformId, spacingId, shadowId, btn){
    let el = document.getElementById(id);
    el.style.color = document.getElementById(colorId).value;
    el.style.textAlign = document.getElementById(alignId).value;
    el.style.textDecoration = document.getElementById(decorationId).value;
    el.style.textTransform = document.getElementById(transformId).value;
    el.style.letterSpacing = document.getElementById(spacingId).value + "px";
    el.style.textShadow = document.getElementById(shadowId).value;
    markCompleted(btn);
    showActivity("Qual propriedade controla o espaçamento entre letras?", ["letter-spacing", "word-spacing", "line-height"], "letter-spacing");
}

function applyFont(id, familyId, sizeId, styleId, btn){
    let el = document.getElementById(id);
    el.style.fontFamily = document.getElementById(familyId).value;
    el.style.fontSize = document.getElementById(sizeId).value + "px";
    el.style.fontStyle = document.getElementById(styleId).value;
    markCompleted(btn);
    showActivity("Qual propriedade altera a família da fonte?", ["font-size", "font-family", "font-style"], "font-family");
}

function applyBackgroundColor(id, colorId, btn){
    document.getElementById(id).style.backgroundColor = document.getElementById(colorId).value;
    markCompleted(btn);
    showActivity("Qual propriedade altera a cor de fundo?", ["background-color", "color", "border-color"], "background-color");
}

function applyTextColor(id, colorId, btn){
    document.getElementById(id).style.color = document.getElementById(colorId).value;
    markCompleted(btn);
    showActivity("Qual propriedade altera a cor do texto?", ["background-color", "color", "font-color"], "color");
}

function applyBorder(id, widthId, styleId, colorId, radiusId, btn){
    let el = document.getElementById(id);
    el.style.borderWidth = document.getElementById(widthId).value + "px";
    el.style.borderStyle = document.getElementById(styleId).value;
    el.style.borderColor = document.getElementById(colorId).value;
    el.style.borderRadius = document.getElementById(radiusId).value + "px";
    markCompleted(btn);
    showActivity("Qual propriedade deixa as bordas arredondadas?", ["border-radius", "border-style", "border-color"], "border-radius");
}

function applyBackground(id, colorId, imageId, repeatId, positionId, attachmentId, btn){
    let el = document.getElementById(id);
    el.style.backgroundColor = document.getElementById(colorId).value;
    el.style.backgroundImage = `url('${document.getElementById(imageId).value}')`;
    el.style.backgroundRepeat = document.getElementById(repeatId).value;
    el.style.backgroundPosition = document.getElementById(positionId).value;
    el.style.backgroundAttachment = document.getElementById(attachmentId).value;
    markCompleted(btn);
    showActivity("Qual propriedade define a imagem de fundo?", ["background-image", "image-src", "background-src"], "background-image");
}

function applyLinkColor(id, colorId, btn){
    document.getElementById(id).style.color = document.getElementById(colorId).value;
    markCompleted(btn);
    showActivity("Qual seletor estiliza links visitados?", [":hover", ":visited", ":active"], ":visited");
}

function applyListStyle(id, typeId, btn){
    document.getElementById(id).style.listStyleType = document.getElementById(typeId).value;
    markCompleted(btn);
    showActivity("Qual propriedade define o tipo de marcador de lista?", ["list-style-type", "marker-type", "bullet-style"], "list-style-type");
}

function applyTable(id, borderWidthId, borderColorId, btn){
    let el = document.getElementById(id);
    el.style.borderWidth = document.getElementById(borderWidthId).value + "px";
    el.style.borderStyle = "solid";
    el.style.borderColor = document.getElementById(borderColorId).value;
    markCompleted(btn);
    showActivity("Qual propriedade controla a espessura da borda?", ["border-style", "border-width", "border-color"], "border-width");
}

function applyDisplay(id, selectId, btn){
    document.getElementById(id).style.display = document.getElementById(selectId).value;
    markCompleted(btn);
    showActivity("Qual propriedade define se um elemento será inline ou block?", ["display", "position", "float"], "display");
}

function applyMaxMinWidth(id, minId, maxId, btn){
    let el = document.getElementById(id);
    el.style.minWidth = document.getElementById(minId).value + "px";
    el.style.maxWidth = document.getElementById(maxId).value + "px";
    markCompleted(btn);
    showActivity("Qual propriedade define a largura mínima de um elemento?", ["width", "min-width", "max-width"], "min-width");
}

function applyPosition(id, selectId, btn){
    document.getElementById(id).style.position = document.getElementById(selectId).value;
    markCompleted(btn);
    showActivity("Qual valor da propriedade position fixa o elemento na tela?", ["absolute", "fixed", "relative"], "fixed");
}

function applyZIndex(id, inputId, btn){
    document.getElementById(id).style.zIndex = document.getElementById(inputId).value;
    markCompleted(btn);
    showActivity("Qual propriedade controla a ordem de sobreposição?", ["position", "z-index", "layer"], "z-index");
}

function applyOverflow(id, selectId, btn){
    document.getElementById(id).style.overflow = document.getElementById(selectId).value;
    markCompleted(btn);
    showActivity("Qual valor de overflow adiciona barras de rolagem?", ["hidden", "auto", "visible"], "auto");
}

function applyFloat(id, selectId, btn){
    document.getElementById(id).style.cssFloat = document.getElementById(selectId).value;
    markCompleted(btn);
    showActivity("Qual propriedade faz o elemento flutuar à esquerda ou direita?", ["float", "align", "display"], "float");
}

function applyInlineBlock(id1, id2, btn){
    document.getElementById(id1).style.display = "inline-block";
    document.getElementById(id2).style.display = "inline-block";
    markCompleted(btn);
    showActivity("Qual valor da propriedade display combina características de inline e block?", ["inline", "block", "inline-block"], "inline-block");
}

function applyTextAlign(id, selectId, btn){
    document.getElementById(id).style.textAlign = document.getElementById(selectId).value;
    markCompleted(btn);
    showActivity("Qual propriedade centraliza um texto?", ["text-align", "align", "justify-content"], "text-align");
}

function applyOpacity(id, inputId, btn){
    document.getElementById(id).style.opacity = document.getElementById(inputId).value;
    markCompleted(btn);
    showActivity("Qual propriedade controla a transparência?", ["opacity", "visibility", "filter"], "opacity");
}

function applySize(id, widthId, heightId, btn){
    let el = document.getElementById(id);
    el.style.width = document.getElementById(widthId).value + "px";
    el.style.height = document.getElementById(heightId).value + "px";
    markCompleted(btn);
    showActivity("Qual propriedade define a altura de um elemento?", ["height", "width", "line-height"], "height");
}

function applyBoxModel(id, padId, borderId, marginId, btn){
    let el = document.getElementById(id);
    el.style.padding = document.getElementById(padId).value + "px";
    el.style.borderWidth = document.getElementById(borderId).value + "px";
    el.style.borderStyle = "solid";
    el.style.margin = document.getElementById(marginId).value + "px";
    markCompleted(btn);
    showActivity("Qual propriedade controla o espaço interno de um elemento?", ["margin", "padding", "border"], "padding");
}

function showActivity(question, options, correct){
    let container = document.createElement("div");
    container.className = "activity";
    let q = document.createElement("p");
    q.textContent = "Atividade: " + question;
    container.appendChild(q);
    options.forEach(opt=>{
        let btn = document.createElement("button");
        btn.textContent = opt;
        btn.style.margin="5px";
        btn.onclick=()=>{
            if(opt===correct){alert("Correto!");}
            else{alert("Tente novamente.");}
        };
        container.appendChild(btn);
    });
    let section = document.querySelector(".hidden-section:not([style*='display: none'])");
    if(section){section.appendChild(container);}
}
