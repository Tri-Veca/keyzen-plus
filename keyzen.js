var data = {};
var hits_correct = 0;
var hits_wrong = 0;
var start_time = 0;
var hpm = 0;
var ratio = 0;

data.chars = " jfkdlsahgyturieowpqbnvmcxz6758493021`-=[]\\;',./ABCDEFGHIJKLMNOPQRSTUVWXYZ~!@#$%^&*()_+{}|:\"<>?";
data.consecutive = 5;
data.word_length = 7;
data.current_layout = "qwerty";
data.custom_chars = {};
data.custom_enabled = false;
data.sound_mode = "all";
data.sounds = { narration: true, click: true, ding: true };
layouts={};
layouts["qwerty"] = " jfkdlsahgyturieowpqbnvmcxz6758493021`-=[]\\;',./ABCDEFGHIJKLMNOPQRSTUVWXYZ~!@#$%^&*()_+{}|:\"<>?";
layouts["azerty"] = " jfkdlsmqhgyturieozpabnvcxw6758493021`-=[]\\;',./ABCDEFGHIJKLMNOPQRSTUVWXYZ~!@#$%^&*()_+{}|:\"<>?";
layouts["colemak"] = " ntesiroahdjglpufywqbkvmcxz1234567890'\",.!?:;/@$%&#*()_ABCDEFGHIJKLMNOPQRSTUVWXYZ~+-={}|^<>`[]\\";
layouts["b�po"] = " tesirunamc,�vodpl�jbk'.qxghyf�zw6758493021`-=[]\\;/ABCDEFGHIJKLMNOPQRSTUVWXYZ~!@#$%^&*()_+{}|:\"<>?";



$(document).ready(function() {
    if (localStorage.data != undefined) {
        load();
        render();
    }
    else {
        apply_defaults();
        set_level(1);
    }
    bind_option_handlers();
    render_options();
    $(document).keypress(keyHandler);
});

$(document).keypress(function(event) {
    if (!sound_enabled('narration')) { return; }

    var keycode = event.keyCode || event.which;

    if(keycode == '97' || keycode == '65') { (new Audio('a.mp3')).play(); }
    if(keycode == '98' || keycode == '66') { (new Audio('b.mp3')).play(); }
    if(keycode == '99' || keycode == '67') { (new Audio('c.mp3')).play(); }
    if(keycode == '100' || keycode == '68') { (new Audio('d.mp3')).play(); }
    if(keycode == '101' || keycode == '69') { (new Audio('e.mp3')).play(); }
    if(keycode == '102' || keycode == '70') { (new Audio('f.mp3')).play(); }
    if(keycode == '103' || keycode == '71') { (new Audio('g.mp3')).play(); }
    if(keycode == '104' || keycode == '72') { (new Audio('h.mp3')).play(); }
    if(keycode == '105' || keycode == '73') { (new Audio('i.mp3')).play(); }
    if(keycode == '106' || keycode == '74') { (new Audio('j.mp3')).play(); }
    if(keycode == '107' || keycode == '75') { (new Audio('k.mp3')).play(); }
    if(keycode == '108' || keycode == '76') { (new Audio('l.mp3')).play(); }
    if(keycode == '109' || keycode == '77') { (new Audio('m.mp3')).play(); }
    if(keycode == '110' || keycode == '78') { (new Audio('n.mp3')).play(); }
    if(keycode == '111' || keycode == '79') { (new Audio('o.mp3')).play(); }
    if(keycode == '112' || keycode == '80') { (new Audio('p.mp3')).play(); }
    if(keycode == '113' || keycode == '81') { (new Audio('q.mp3')).play(); }
    if(keycode == '114' || keycode == '82') { (new Audio('r.mp3')).play(); }
    if(keycode == '115' || keycode == '83') { (new Audio('s.mp3')).play(); }
    if(keycode == '116' || keycode == '84') { (new Audio('t.mp3')).play(); }
    if(keycode == '117' || keycode == '85') { (new Audio('u.mp3')).play(); }
    if(keycode == '118' || keycode == '86') { (new Audio('v.mp3')).play(); }
    if(keycode == '119' || keycode == '87') { (new Audio('w.mp3')).play(); }
    if(keycode == '120' || keycode == '88') { (new Audio('x.mp3')).play(); }
    if(keycode == '121' || keycode == '89') { (new Audio('y.mp3')).play(); }
    if(keycode == '122' || keycode == '90') { (new Audio('z.mp3')).play(); }

    if(keycode == '48') { (new Audio('0.mp3')).play(); }
    if(keycode == '49') { (new Audio('1.mp3')).play(); }
    if(keycode == '50') { (new Audio('2.mp3')).play(); }
    if(keycode == '51') { (new Audio('3.mp3')).play(); }
    if(keycode == '52') { (new Audio('4.mp3')).play(); }
    if(keycode == '53') { (new Audio('5.mp3')).play(); }
    if(keycode == '54') { (new Audio('6.mp3')).play(); }
    if(keycode == '55') { (new Audio('7.mp3')).play(); }
    if(keycode == '56') { (new Audio('8.mp3')).play(); }
    if(keycode == '57') { (new Audio('9.mp3')).play(); }

    if(keycode == '43') { (new Audio('+.mp3')).play(); }
    if(keycode == '45') { (new Audio('-.mp3')).play(); }
    if(keycode == '61') { (new Audio('=.mp3')).play(); }
    if(keycode == '44') { (new Audio('comma.mp3')).play(); }
    if(keycode == '58') { (new Audio('colon.mp3')).play(); }
    if(keycode == '59') { (new Audio('semicolon.mp3')).play(); }
    if(keycode == '46') { (new Audio('period.mp3')).play(); }
    if(keycode == '126') { (new Audio('tilde.mp3')).play(); }
    if(keycode == '96') { (new Audio('backtick.mp3')).play(); }
    if(keycode == '39') { (new Audio('apostrophe.mp3')).play(); }
    if(keycode == '33') { (new Audio('exclamation.mp3')).play(); }
    if(keycode == '64') { (new Audio('at.mp3')).play(); }
     if(keycode == '35') { (new Audio('pound.mp3')).play(); }
    if(keycode == '36') { (new Audio('dollar.mp3')).play(); }
    if(keycode == '37') { (new Audio('percent.mp3')).play(); }
    if(keycode == '42') { (new Audio('asterisk.mp3')).play(); }
    if(keycode == '38') { (new Audio('ampersand.mp3')).play(); }

    if(keycode == '91') { (new Audio('lbracket.mp3')).play(); }
    if(keycode == '93') { (new Audio('rbracket.mp3')).play(); }
    if(keycode == '123') { (new Audio('lcurly.mp3')).play(); }
    if(keycode == '125') { (new Audio('rcurly.mp3')).play(); }
    if(keycode == '92') { (new Audio('backslash.mp3')).play(); }
    if(keycode == '94') { (new Audio('^.mp3')).play(); }
    if(keycode == '95') { (new Audio('underscore.mp3')).play(); }
    if(keycode == '124') { (new Audio('pipe.mp3')).play(); }

    if(keycode == '60') { (new Audio('lessthan.mp3')).play(); }
    if(keycode == '62') { (new Audio('greaterthan.mp3')).play(); }
    if(keycode == '34') { (new Audio('quote.mp3')).play(); }
    if(keycode == '63') { (new Audio('question.mp3')).play(); }
    if(keycode == '47') { (new Audio('slash.mp3')).play(); }
    if(keycode == 40) { (new Audio('left_parenthesis.mp3')).play(); }
    if(keycode == 41) { (new Audio('right_parenthesis.mp3')).play(); }

});








function start_stats() {
    start_time = start_time || Math.floor(new Date().getTime() / 1000);
}

function update_stats() {
    if (start_time) {
        var current_time = (Math.floor(new Date().getTime() / 1000));
        ratio = Math.floor(
            hits_correct / (hits_correct + hits_wrong) * 100
        );
        hpm = Math.floor(
            (hits_correct + hits_wrong) / (current_time - start_time) * 60
        );
        if (!isFinite(hpm)) { hpm = 0; }
    }
}


function set_level(l) {
    data.in_a_row = {};
    for(var i = 0; i < data.chars.length; i++) {
        data.in_a_row[data.chars[i]] = data.consecutive;
    }
    data.in_a_row[data.chars[l]] = 0;
    data.level = l;
    reset_round();
    save();
    render();
}

function set_level_from_click(l) {
    data.custom_enabled = false;
    set_level(l);
    render_options();
}

function set_layout(l) {
    data.current_layout = l
	data.chars = layouts[l]
    if (data.custom_chars) {
        for (var c in data.custom_chars) {
            if (data.chars.indexOf(c) == -1) {
                delete data.custom_chars[c];
            }
        }
    }
    data.in_a_row = {};
    for(var i = 0; i < data.chars.length; i++) {
        data.in_a_row[data.chars[i]] = data.consecutive;
    }
    reset_round();
    save();
    render();
    render_options();
}

function reset_round() {
    data.word = generate_word();
    data.word_index = 0;
    data.keys_hit = "";
    data.word_errors = {};
}

function play_file(file) {
    if (!file) { return; }
    try {
        var audio = new Audio(file);
        var played = audio.play();
        if (played && typeof played.catch === 'function') {
            played.catch(function() {});
        }
    } catch (e) {}
}

function sound_enabled(name) {
    if (data.sound_mode === 'all') { return true; }
    if (data.sound_mode === 'off') { return false; }
    return !!(data.sounds && data.sounds[name]);
}




function keyHandler(e) {
    start_stats();

    var key = String.fromCharCode(e.which);
    if (data.chars.indexOf(key) > -1){
        e.preventDefault();
    }
    else {
    	return;
    }
    data.keys_hit += key;
    if (typeof data.in_a_row[key] !== 'number') { data.in_a_row[key] = 0; }
    if(key == data.word[data.word_index]) {
        hits_correct += 1;
        data.in_a_row[key] += 1;
        if (sound_enabled('click')) { play_file('click.wav'); }
    }
    else {
        hits_wrong += 1;
        data.in_a_row[data.word[data.word_index]] = 0;
        data.in_a_row[key] = 0;
        if (sound_enabled('click')) { play_file('clack.wav'); }
        data.word_errors[data.word_index] = true;
    }
    data.word_index += 1;
    if (data.word_index >= data.word.length) {
        setTimeout(next_word, 400);
    }

    update_stats();

    render();
    save();
}

function next_word(){
	if(!data.custom_enabled && get_training_chars().length == 0) {
		level_up();
	}
	reset_round();
	update_stats();

    render();
    save();
}


function level_up() {
    if (data.level + 1 <= data.chars.length - 1) {
        if (sound_enabled('ding')) { play_file('ding.wav'); }
    }
    l = Math.min(data.level + 1, data.chars.length);
    set_level(l);
}


function save() {
    localStorage.data = JSON.stringify(data);
}


function load() {
    data = JSON.parse(localStorage.data);
    apply_defaults();
}


function apply_defaults() {
    if (!data.chars) {
        data.chars = layouts[data.current_layout] || layouts["qwerty"];
    }
    if (typeof data.consecutive !== 'number') { data.consecutive = 5; }
    if (typeof data.word_length !== 'number') { data.word_length = 7; }
    if (typeof data.level !== 'number') { data.level = 1; }
    if (data.level > data.chars.length - 1) { data.level = data.chars.length - 1; }
    if (!data.in_a_row || typeof data.in_a_row !== 'object') { data.in_a_row = {}; }
    for (var i = 0; i < data.chars.length; i++) {
        if (typeof data.in_a_row[data.chars[i]] !== 'number') {
            data.in_a_row[data.chars[i]] = data.consecutive;
        }
    }
    if (!data.custom_chars || typeof data.custom_chars !== 'object') { data.custom_chars = {}; }
    if (typeof data.custom_enabled !== 'boolean') { data.custom_enabled = false; }
    if (data.sound_mode !== 'all' && data.sound_mode !== 'off' && data.sound_mode !== 'custom') {
        data.sound_mode = 'all';
    }
    if (!data.sounds || typeof data.sounds !== 'object') { data.sounds = {}; }
    if (typeof data.sounds.narration !== 'boolean') { data.sounds.narration = true; }
    if (typeof data.sounds.click !== 'boolean') { data.sounds.click = true; }
    if (typeof data.sounds.ding !== 'boolean') { data.sounds.ding = true; }
}


function render() {
    render_layout();
    render_level();
    render_word();
    render_level_bar();
    render_rigor();
    render_stats();
}

function render_layout() {
	var layouts_html = "<span id='layout'>";
	for(var layout in layouts){
		if(data.current_layout == layout){
			layouts_html += "<span style='color: #F00' onclick='set_layout(\"" + layout + "\");'> "
		} else {
		 layouts_html += "<span style='color: #AAA' onclick='set_layout(\"" + layout + "\");'> "
		}
		layouts_html += layout + "</span>";
	}
	layouts_html += "</span>";
	$("#layout").html('Choose layout : ' + layouts_html);
}

function render_level() {
    var chars = "<span id='level-chars-wrap'>";
    var level_chars = get_level_chars();
    var training_chars = get_training_chars();
    for (var i = 0; i < data.chars.length; i++) {
        var c = data.chars[i];
        var color = '#AAA';
        if (data.custom_enabled) {
            if (data.custom_chars[c]) { color = '#000'; }
        }
        else if (training_chars.indexOf(c) != -1) {
            color = '#F00';
        }
        else if (level_chars.indexOf(c) != -1) {
            color = '#000';
        }
        chars += "<span class='level-char' style='color: " + color + "' data-level-index='" + i + "'>";
        chars += display_char(c);
        chars += "</span>";
    }
    chars += "</span>";
    var label = data.custom_enabled ? 'a la carte &mdash; click a character to include / exclude: ' : 'click to set level: ';
    $("#level-chars").html(label + chars);
}

function escape_html(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function display_char(c) {
    if (c === ' ') { return '&#9141;'; }
    return escape_html(c);
}

function render_rigor() {
    chars = "<span id='rigor-number' onclick='inc_rigor();'>";
    chars += '' + data.consecutive;
    chars += '<span>';
    $('#rigor').html('click to set required repititions: ' + chars);
}

function render_stats() {
    $("#stats").text([
        "hits per minute: ", hpm, " ",
        "correctness: ", ratio, "%"
    ].join(""));
}

function inc_rigor() {
    data.consecutive += 1;
    if (data.consecutive > 9) {
        data.consecutive = 2;
    }
    render_rigor();
}


function render_level_bar() {
    if (data.custom_enabled) {
        $('#next-level').css({'width': $('#level-chars-wrap').innerWidth() + 'px'});
        return;
    }
    var training_chars = get_training_chars();
    if(training_chars.length == 0) {
        m = data.consecutive;
    }
    else {
        m = 1e100;
        for(var c in training_chars) {
            m = Math.min(data.in_a_row[training_chars[c]], m);
        }
    }
    m = Math.floor($('#level-chars-wrap').innerWidth() * Math.min(1.0, m / data.consecutive));
    $('#next-level').css({'width': '' + m + 'px'});
    
}   

function render_word() {
    var word = "";
    for (var i = 0; i < data.word.length; i++) {
        sclass = "normalChar";
        if (i > data.word_index) {
            sclass = "normalChar";
        }
        else if (i == data.word_index) {
            sclass = "currentChar";
        }
        else if(data.word_errors[i]) {
            sclass = "errorChar";
        }
        else {
            sclass = "goodChar";
        }
        word += "<span class='" + sclass + "'>";
        word += display_char(data.word[i]);
        word += "</span>";
    }
    var keys_hit = "<span class='keys-hit'>";
    for(var d in data.keys_hit) {
        keys_hit += display_char(data.keys_hit[d]);
    }
    for(var i = data.word_index; i < data.word_length; i++) {
        keys_hit += "&nbsp;";
    }
    keys_hit += "</span>";
    $("#word").html(word + "<br>" + keys_hit);
}


function generate_word() {
    var word = '';
    var pool = get_practice_chars();
    var focus = data.custom_enabled ? [] : get_training_chars();
    for(var i = 0; i < data.word_length; i++) {
        var c = choose(focus);
        if(c != undefined && c != word[word.length-1]) {
            word += c;
        }
        else {
            word += choose(pool);
        }
    }
    return word;
}


function get_level_chars() {
    return data.chars.slice(0, data.level + 1).split('');
}

function get_custom_chars() {
    var chars = [];
    for (var i = 0; i < data.chars.length; i++) {
        if (data.custom_chars[data.chars[i]]) {
            chars.push(data.chars[i]);
        }
    }
    return chars;
}

function get_practice_chars() {
    if (data.custom_enabled) {
        var custom = get_custom_chars();
        if (custom.length > 0) { return custom; }
    }
    return get_level_chars();
}

function get_training_chars() {
    var training_chars = [];
    var level_chars = get_level_chars();
    for(var x in level_chars) {
        if (data.in_a_row[level_chars[x]] < data.consecutive) {
            training_chars.push(level_chars[x]);
        }
    }
    return training_chars;
}

function bind_option_handlers() {
    $('#options-toggle').click(function() {
        $('#options-panel').toggleClass('open');
        $(this).toggleClass('active');
    });
    $('#options-close').click(function() {
        $('#options-panel').removeClass('open');
        $('#options-toggle').removeClass('active');
    });
    $('#level-chars').delegate('.level-char', 'click', function() {
        var index = parseInt($(this).attr('data-level-index'), 10);
        if (data.custom_enabled) {
            toggle_custom_char(data.chars[index]);
        }
        else {
            set_level_from_click(index);
        }
    });
    $('#practice-modes').delegate('button', 'click', function() {
        set_practice_mode($(this).attr('data-practice-mode'));
    });
    $('#custom-actions').delegate('button', 'click', function() {
        apply_custom_preset($(this).attr('data-preset'));
    });
    $('#custom-grid').delegate('.char-toggle', 'click', function() {
        var index = parseInt($(this).attr('data-char-index'), 10);
        toggle_custom_char(data.chars[index]);
    });
    $('#sound-modes').delegate('button', 'click', function() {
        set_sound_mode($(this).attr('data-sound-mode'));
    });
    $('#sound-toggles').delegate('input', 'change', function() {
        set_sound($(this).attr('data-sound'), $(this).is(':checked'));
    });
    $('#reset-progress').click(function() {
        reset_progress();
    });
    $('#reset-all').click(function() {
        reset_everything();
    });
}

function reset_stats() {
    hits_correct = 0;
    hits_wrong = 0;
    start_time = 0;
    hpm = 0;
    ratio = 0;
}

function reset_progress() {
    if (!window.confirm('Reset your level, repetitions, and typing stats? Your layout, character selection, and sound settings will be kept.')) {
        return;
    }
    reset_stats();
    data.level = 1;
    data.in_a_row = {};
    for (var i = 0; i < data.chars.length; i++) {
        data.in_a_row[data.chars[i]] = data.consecutive;
    }
    if (!data.custom_enabled) {
        data.in_a_row[data.chars[1]] = 0;
    }
    reset_round();
    save();
    render();
    render_options();
}

function reset_everything() {
    if (!window.confirm('Reset everything? This clears your progress and all options, returning the app to its defaults.')) {
        return;
    }
    reset_stats();
    localStorage.removeItem('data');
    data = {
        chars: layouts["qwerty"],
        consecutive: 5,
        word_length: 7,
        current_layout: "qwerty",
        custom_chars: {},
        custom_enabled: false,
        sound_mode: "all",
        sounds: { narration: true, click: true, ding: true }
    };
    apply_defaults();
    set_level(1);
    render_options();
}

function render_options() {
    var practice = '';
    practice += '<button type="button" class="option-btn' + (!data.custom_enabled ? ' active' : '') + '" data-practice-mode="level">Level progression</button>';
    practice += '<button type="button" class="option-btn' + (data.custom_enabled ? ' active' : '') + '" data-practice-mode="custom">A la carte</button>';
    $('#practice-modes').html(practice);

    var presets = [
        ['all', 'All'],
        ['none', 'Clear'],
        ['letters', 'Letters'],
        ['numbers', 'Numbers'],
        ['symbols', 'Symbols']
    ];
    var actions = '';
    for (var i = 0; i < presets.length; i++) {
        actions += '<button type="button" class="option-btn" data-preset="' + presets[i][0] + '">' + presets[i][1] + '</button>';
    }
    $('#custom-actions').html(actions);

    var grid = '';
    for (var j = 0; j < data.chars.length; j++) {
        var c = data.chars[j];
        var selected = !!data.custom_chars[c];
        grid += '<button type="button" class="char-toggle' + (selected ? ' selected' : '') + '" data-char-index="' + j + '" title="' + escape_html(c === ' ' ? 'space' : c) + '">' + display_char(c) + '</button>';
    }
    $('#custom-grid').html(grid);
    $('#custom-grid-wrap').toggleClass('inactive', !data.custom_enabled);

    var count = get_custom_chars().length;
    if (!data.custom_enabled) {
        $('#custom-hint').text('Using level progression. Choose A la carte to pick exactly which characters appear.');
    }
    else if (count === 0) {
        $('#custom-hint').text('No characters selected - the current level is used until you pick some.');
    }
    else {
        $('#custom-hint').text(count + ' character' + (count === 1 ? '' : 's') + ' selected.');
    }

    var modes = [
        ['all', 'All on'],
        ['off', 'All off'],
        ['custom', 'Custom']
    ];
    var soundModes = '';
    for (var k = 0; k < modes.length; k++) {
        soundModes += '<button type="button" class="option-btn' + (data.sound_mode === modes[k][0] ? ' active' : '') + '" data-sound-mode="' + modes[k][0] + '">' + modes[k][1] + '</button>';
    }
    $('#sound-modes').html(soundModes);

    var disabled = data.sound_mode !== 'custom';
    var sounds = [
        ['narration', 'Letter narration'],
        ['click', 'Key clicks'],
        ['ding', 'Level-up ding']
    ];
    var toggles = '';
    for (var s = 0; s < sounds.length; s++) {
        var name = sounds[s][0];
        toggles += '<label' + (disabled ? ' class="disabled"' : '') + '>';
        toggles += '<input type="checkbox" data-sound="' + name + '"' + (sound_enabled(name) ? ' checked' : '') + (disabled ? ' disabled' : '') + '>';
        toggles += sounds[s][1] + '</label>';
    }
    $('#sound-toggles').html(toggles);
}

function set_practice_mode(mode) {
    if (mode === 'custom') {
        if (get_custom_chars().length === 0) {
            var level_chars = get_level_chars();
            data.custom_chars = {};
            for (var i = 0; i < level_chars.length; i++) {
                data.custom_chars[level_chars[i]] = true;
            }
        }
        data.custom_enabled = true;
    }
    else {
        data.custom_enabled = false;
    }
    reset_round();
    save();
    render();
    render_options();
}

function toggle_custom_char(c) {
    if (data.custom_chars[c]) {
        delete data.custom_chars[c];
    }
    else {
        data.custom_chars[c] = true;
    }
    data.custom_enabled = true;
    reset_round();
    save();
    render();
    render_options();
}

function apply_custom_preset(name) {
    var chars = data.chars.split('');
    var selected = [];
    for (var i = 0; i < chars.length; i++) {
        var c = chars[i];
        var isLetter = /[a-z]/i.test(c);
        var isNumber = /[0-9]/.test(c);
        if (name === 'all') {
            selected.push(c);
        }
        else if (name === 'letters' && isLetter) {
            selected.push(c);
        }
        else if (name === 'numbers' && isNumber) {
            selected.push(c);
        }
        else if (name === 'symbols' && !isLetter && !isNumber && c !== ' ') {
            selected.push(c);
        }
    }
    data.custom_chars = {};
    for (var j = 0; j < selected.length; j++) {
        data.custom_chars[selected[j]] = true;
    }
    data.custom_enabled = true;
    reset_round();
    save();
    render();
    render_options();
}

function set_sound_mode(mode) {
    data.sound_mode = mode;
    save();
    render_options();
}

function set_sound(name, value) {
    data.sounds[name] = !!value;
    save();
    render_options();
}

function choose(a) {
    return a[Math.floor(Math.random() * a.length)];
}
